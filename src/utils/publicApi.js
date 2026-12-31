import axios from 'axios'
import api from '@/api'

export const PUBLIC_API_TIMEOUT = 10000

export class InvalidPublicResponseError extends Error {
    constructor() {
        super('The server returned an unexpected response.')
        this.name = 'InvalidPublicResponseError'
    }
}

export function createPublicRequest() {
    const controller = new AbortController()
    let timedOut = false
    let cancelled = false
    const timeoutId = setTimeout(() => {
        timedOut = true
        controller.abort()
    }, PUBLIC_API_TIMEOUT)

    return {
        signal: controller.signal,
        timedOut: () => timedOut,
        cancelled: () => cancelled,
        cancel() {
            clearTimeout(timeoutId)
            if (!controller.signal.aborted) {
                cancelled = true
                controller.abort()
            }
        },
        dispose() {
            clearTimeout(timeoutId)
        }
    }
}

export async function fetchPublicResponse(endpoint, request, config = {}) {
    logPublicApiEvent('request_started', endpoint)

    try {
        const response = await api.get(endpoint, {
            ...config,
            timeout: PUBLIC_API_TIMEOUT,
            signal: request.signal
        })

        logPublicApiEvent('response_received', endpoint, {
            status: response.status,
            shape: describeShape(response.data)
        })

        return response
    } catch (error) {
        const category = getErrorCategory(error, request)
        const details = {
            category,
            status: error.response?.status || null,
            code: error.code || null
        }

        if (category === 'cancelled') {
            logPublicApiEvent('request_cancelled', endpoint, details)
        } else {
            logPublicApiEvent('request_failed', endpoint, details, true)
        }

        throw error
    }
}

export function extractPublicCollection(response, isValidRecord, endpoint) {
    const payload = response?.data
    const records = Array.isArray(payload) ? payload : payload?.data
    if (!Array.isArray(records) || !records.every(isValidRecord)) {
        logPublicApiEvent('invalid_response', endpoint, {
            status: response?.status || null,
            shape: describeShape(payload)
        }, true)
        throw new InvalidPublicResponseError()
    }

    return {
        records,
        payload: Array.isArray(payload) ? {} : payload
    }
}

export function extractPublicRecord(response, isValidRecord, endpoint) {
    const payload = response?.data
    const record = payload && typeof payload === 'object' && !Array.isArray(payload)
        ? (Object.prototype.hasOwnProperty.call(payload, 'data') ? payload.data : payload)
        : null

    if (!isValidRecord(record)) {
        logPublicApiEvent('invalid_response', endpoint, {
            status: response?.status || null,
            shape: describeShape(payload)
        }, true)
        throw new InvalidPublicResponseError()
    }

    return record
}

export function getPublicErrorMessage(error, request, resourceLabel) {
    if (
        request.timedOut()
        || error.code === 'ECONNABORTED'
        || error.code === 'ETIMEDOUT'
    ) {
        return `Loading ${resourceLabel} timed out after 10 seconds. Please retry.`
    }

    if (error instanceof InvalidPublicResponseError) {
        return `The server returned invalid ${resourceLabel} data. Please retry.`
    }

    if (error.response) {
        if (error.response.status === 404) {
            return `The ${resourceLabel} endpoint was not found. Please retry later.`
        }

        return `Unable to load ${resourceLabel} (HTTP ${error.response.status}). Please retry.`
    }

    return `Could not connect to the server to load ${resourceLabel}. Check your connection and retry.`
}

export function logPublicLoadingState(endpoint, state, requestId) {
    logPublicApiEvent('loading_state', endpoint, { state, requestId })
}

function getErrorCategory(error, request) {
    if (
        request.timedOut()
        || error.code === 'ECONNABORTED'
        || error.code === 'ETIMEDOUT'
    ) {
        return 'timeout'
    }
    if (request.cancelled() || axios.isCancel(error)) {
        return 'cancelled'
    }
    if (error.response) {
        return `http_${error.response.status}`
    }

    return 'network'
}

function describeShape(value) {
    if (Array.isArray(value)) {
        return `array(${value.length})`
    }
    if (value === null) {
        return 'null'
    }
    if (typeof value === 'object') {
        const recordCount = Array.isArray(value.data) ? value.data.length : null
        return {
            type: 'object',
            keys: Object.keys(value),
            recordCount
        }
    }

    return typeof value
}

function logPublicApiEvent(event, endpoint, details = {}, isError = false) {
    if (process.env.NODE_ENV !== 'development') {
        return
    }

    const log = isError ? console.error : console.debug
    log(`[Public API] ${event}`, { endpoint, ...details })
}
