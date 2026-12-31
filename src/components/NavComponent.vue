<template>
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark ftco-navbar-light" id="ftco-navbar">
        <div class="container d-flex align-items-center">
            <button class="navbar-toggler" type="button" data-toggle="collapse"
                data-target="#ftco-nav" aria-controls="ftco-nav"
                aria-expanded="false" aria-label="Toggle navigation">
                <span class="fa fa-bars"></span> Menu
            </button>

            <div class="collapse navbar-collapse" id="ftco-nav">
                <ul class="navbar-nav mr-auto">
                    <li class="nav-item">
                        <router-link to="/" class="nav-link" active-class="active">Home</router-link>
                    </li>
                    <li class="nav-item">
                        <router-link to="/projects" class="nav-link" active-class="active">Projects</router-link>
                    </li>
                    <li class="nav-item">
                        <router-link to="/shareholder" class="nav-link" active-class="active">Shareholder</router-link>
                    </li>
                    <li ref="exploreMenuRoot" class="nav-item explore-nav-item">
                        <button ref="exploreToggle"
                                type="button"
                                class="nav-link explore-toggle"
                                :class="{ active: isExploreActive }"
                                aria-haspopup="true"
                                aria-controls="explore-dropdown-menu"
                                :aria-expanded="isExploreOpen"
                                @click="toggleExplore">
                            Explore
                            <span class="fa fa-angle-down ml-2" aria-hidden="true"></span>
                        </button>
                        <ul id="explore-dropdown-menu"
                            v-show="isExploreOpen"
                            class="explore-dropdown-menu"
                            :aria-hidden="!isExploreOpen">
                            <li>
                                <router-link to="/careers"
                                             class="nav-link explore-dropdown-link"
                                             active-class="active"
                                             @click="closeExplore">
                                    Careers
                                </router-link>
                            </li>
                            <li>
                                <router-link to="/how-it-works"
                                             class="nav-link explore-dropdown-link"
                                             active-class="active"
                                             @click="closeExplore">
                                    How It Works
                                </router-link>
                            </li>
                            <li>
                                <router-link to="/about"
                                             class="nav-link explore-dropdown-link"
                                             active-class="active"
                                             @click="closeExplore">
                                    About
                                </router-link>
                            </li>
                        </ul>
                    </li>
                    <li class="nav-item">
                        <router-link to="/contact" class="nav-link" active-class="active">Contact</router-link>
                    </li>
                </ul>

                <button class="btn-custom nira-button" @click="toggleChat" :aria-expanded="isChatOpen">
                    <i class="fa fa-comments mr-1"></i>
                    Nira AI
                </button>
            </div>
        </div>
    </nav>

    <section
        v-if="isChatOpen"
        class="nira-chat-window"
        role="dialog"
        aria-modal="false"
        aria-labelledby="nira-title"
    >
        <header class="nira-header">
            <div class="nira-brand">
                <span class="nira-avatar"><i class="fa fa-comments"></i></span>
                <div>
                    <strong id="nira-title">Nira AI</strong>
                    <small>Nirmanic assistant · Session-only chat</small>
                </div>
            </div>
            <div class="nira-header-actions">
                <button class="nira-icon-btn" type="button" title="Start a new chat" aria-label="Start a new chat" @click="startNewChat">
                    <i class="fa fa-plus"></i>
                </button>
                <button class="nira-icon-btn" type="button" title="Close chat" aria-label="Close chat" @click="toggleChat">
                    <i class="fa fa-times"></i>
                </button>
            </div>
        </header>

        <div ref="chatBody" class="nira-body" aria-live="polite" @click="handleMessageClick">
            <div
                v-for="item in messages"
                :key="item.id"
                class="nira-message-row"
                :class="`${item.role}-row`"
            >
                <div
                    class="nira-message"
                    :class="`${item.role}-message`"
                >
                    <div v-if="item.role === 'user'">{{ item.content }}</div>
                    <div v-else-if="item.role === 'assistant'" class="nira-markdown" v-html="renderMarkdown(item.content)"></div>
                    <div v-else>{{ item.content }}</div>

                    <div v-if="item.sources && item.sources.length" class="nira-sources">
                        <strong>Web sources</strong>
                        <a
                            v-for="source in item.sources"
                            :key="source.url"
                            :href="source.url"
                            target="_blank"
                            rel="noopener noreferrer"
                        >{{ source.title }}</a>
                    </div>

                    <div v-if="item.role === 'assistant' && !item.greeting && !isLoading" class="nira-message-actions">
                        <button type="button" @click="copyMessage(item.content)" aria-label="Copy response">
                            <i class="fa fa-copy"></i> Copy
                        </button>
                        <button v-if="item.id === latestAssistantId" type="button" @click="regenerateResponse">
                            <i class="fa fa-refresh"></i> Regenerate
                        </button>
                    </div>
                    <span v-if="item.role === 'assistant' && item.id === activeAssistantId && isLoading && !item.content" class="nira-typing">
                        <span></span><span></span><span></span>
                    </span>
                </div>
            </div>

            <div v-if="messages.length === 1 && isAuthenticated" class="nira-suggestions">
                <p>What can I help you with?</p>
                <button
                    v-for="suggestion in suggestions"
                    :key="suggestion"
                    type="button"
                    @click="sendSuggestedMessage(suggestion)"
                >{{ suggestion }}</button>
            </div>

            <p v-if="copyStatus" class="nira-copy-status" role="status">{{ copyStatus }}</p>
        </div>

        <div v-if="uiError" class="nira-inline-error" role="alert">{{ uiError }}</div>

        <div v-if="!isAuthenticated" class="nira-login-prompt">
            <i class="fa fa-lock"></i>
            <h3>Sign in to chat with Nira</h3>
            <p>Chat is available to signed-in Nirmanic users. Conversations and uploaded documents are not saved.</p>
            <button type="button" @click="goToLogin">Sign in</button>
        </div>

        <form v-else class="nira-footer" @submit.prevent="sendMessage">
            <div v-if="selectedFile" class="nira-attachment">
                <i class="fa fa-file-text-o"></i>
                <span>{{ selectedFile.name }}</span>
                <button type="button" aria-label="Remove attachment" @click="removeAttachment">
                    <i class="fa fa-times"></i>
                </button>
            </div>
            <div class="nira-compose">
                <label class="nira-attach-btn" for="nira-document" title="Attach a PDF, DOCX, or TXT file (up to 10 MB)">
                    <i class="fa fa-paperclip"></i>
                </label>
                <input
                    id="nira-document"
                    ref="fileInput"
                    class="sr-only"
                    type="file"
                    accept=".pdf,.docx,.txt"
                    @change="selectDocument"
                >
                <textarea
                    v-model="message"
                    maxlength="5000"
                    rows="1"
                    placeholder="Ask Nira about Nirmanic..."
                    aria-label="Message Nira"
                    :disabled="isLoading"
                    @keydown.enter.exact.prevent="sendMessage"
                ></textarea>
                <button v-if="isLoading" class="nira-stop-btn" type="button" aria-label="Stop generating" @click="stopGeneration">
                    <i class="fa fa-stop"></i>
                </button>
                <button v-else class="nira-send-btn" type="submit" :disabled="!message.trim() && !selectedFile" aria-label="Send message">
                    <i class="fa fa-paper-plane"></i>
                </button>
            </div>
            <small>Public project/site information only. Uploaded files are processed temporarily, not stored.</small>
        </form>
    </section>
</template>

<script>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import api from '@/api';

export default {
    name: 'NavComponent',

    setup() {
        const router = useRouter();
        const isChatOpen = ref(false);
        const isExploreOpen = ref(false);
        const exploreMenuRoot = ref(null);
        const exploreToggle = ref(null);
        const isAuthenticated = ref(Boolean(getAuthToken()));
        const message = ref('');
        const isLoading = ref(false);
        const selectedFile = ref(null);
        const fileInput = ref(null);
        const chatBody = ref(null);
        const markdownReady = ref(false);
        const copyStatus = ref('');
        const uiError = ref('');
        const activeAssistantId = ref(null);
        const messages = ref([{
            id: 'nira-welcome',
            role: 'assistant',
            greeting: true,
            content: "Hello! I'm Nira, your Nirmanic assistant. I can help with public project and site information, general questions, or a document you attach for this chat."
        }]);
        const suggestions = [
            'What projects are available?',
            'How can I learn about Nirmanic?',
            'Summarize an attached document'
        ];
        let activeController = null;
        let lastDocumentFile = null;
        let copyStatusTimer = null;
        let markdownRenderer = null;

        const latestAssistantId = computed(() => {
            const latest = [...messages.value].reverse().find(item => item.role === 'assistant' && !item.greeting);
            return latest ? latest.id : null;
        });
        const isExploreActive = computed(() => {
            const path = router.currentRoute.value.path;
            return ['/careers', '/how-it-works', '/about']
                .some(route => path === route || path.startsWith(`${route}/`));
        });

        const closeExplore = () => {
            isExploreOpen.value = false;
        };

        const toggleExplore = () => {
            isExploreOpen.value = !isExploreOpen.value;
        };

        const handleExploreOutsideClick = event => {
            if (exploreMenuRoot.value && !exploreMenuRoot.value.contains(event.target)) {
                closeExplore();
            }
        };

        watch(() => router.currentRoute.value.fullPath, closeExplore);

        const renderMarkdown = content => markdownReady.value && markdownRenderer
            ? markdownRenderer(content || '')
            : `<p>${escapeHtml(content || '').replace(/\n/g, '<br>')}</p>`;

        const loadMarkdownRenderer = async () => {
            if (markdownRenderer) {
                return;
            }

            const [
                markdownModule,
                purifierModule,
                highlightModule,
                javascriptModule,
                typescriptModule,
                phpModule,
                xmlModule,
                cssModule,
                jsonModule,
                bashModule,
                sqlModule,
                pythonModule
            ] = await Promise.all([
                import('markdown-it'),
                import('dompurify'),
                import('highlight.js/lib/core'),
                import('highlight.js/lib/languages/javascript'),
                import('highlight.js/lib/languages/typescript'),
                import('highlight.js/lib/languages/php'),
                import('highlight.js/lib/languages/xml'),
                import('highlight.js/lib/languages/css'),
                import('highlight.js/lib/languages/json'),
                import('highlight.js/lib/languages/bash'),
                import('highlight.js/lib/languages/sql'),
                import('highlight.js/lib/languages/python')
            ]);

            const MarkdownIt = markdownModule.default;
            const DOMPurify = purifierModule.default;
            const highlighter = highlightModule.default;
            [
                ['javascript', javascriptModule.default],
                ['typescript', typescriptModule.default],
                ['php', phpModule.default],
                ['xml', xmlModule.default],
                ['html', xmlModule.default],
                ['css', cssModule.default],
                ['json', jsonModule.default],
                ['bash', bashModule.default],
                ['sql', sqlModule.default],
                ['python', pythonModule.default]
            ].forEach(([name, language]) => highlighter.registerLanguage(name, language));

            const renderer = new MarkdownIt({
                html: false,
                breaks: true,
                highlight(code, language) {
                    return language && highlighter.getLanguage(language)
                        ? highlighter.highlight(code, { language }).value
                        : highlighter.highlightAuto(code).value;
                }
            });
            renderer.renderer.rules.fence = (tokens, index) => {
                const code = tokens[index].content;
                const language = tokens[index].info.trim().split(/\s+/)[0];
                const highlighted = language && highlighter.getLanguage(language)
                    ? highlighter.highlight(code, { language }).value
                    : highlighter.highlightAuto(code).value;

                return `<div class="nira-code-block"><button type="button" class="nira-code-copy" data-code="${encodeURIComponent(code)}">Copy code</button><pre><code class="hljs">${highlighted}</code></pre></div>`;
            };

            markdownRenderer = content => DOMPurify.sanitize(renderer.render(content), {
                ADD_ATTR: ['data-code']
            });
            markdownReady.value = true;
        };

        const scrollToLatest = async () => {
            await nextTick();
            if (chatBody.value) {
                chatBody.value.scrollTop = chatBody.value.scrollHeight;
            }
        };

        watch(messages, scrollToLatest, { deep: true });

        const handleAuthChanged = () => {
            const wasAuthenticated = isAuthenticated.value;
            isAuthenticated.value = Boolean(getAuthToken());
            if (wasAuthenticated && !isAuthenticated.value) {
                startNewChat();
            }
        };

        const goToLogin = () => {
            router.push({
                path: '/login',
                query: { redirect: router.currentRoute.value.fullPath }
            });
        };

        const stopGeneration = () => {
            if (activeController) {
                activeController.abort();
            }
        };

        const toggleChat = () => {
            if (isChatOpen.value) {
                stopGeneration();
                isChatOpen.value = false;
                return;
            }

            handleAuthChanged();
            isChatOpen.value = true;
            scrollToLatest();
            if (isAuthenticated.value) {
                loadMarkdownRenderer().catch(() => {
                    uiError.value = 'Rich text formatting could not be loaded. Responses will still be shown safely as plain text.';
                });
            }
        };

        const startNewChat = () => {
            stopGeneration();
            messages.value = [{
                id: `nira-welcome-${Date.now()}`,
                role: 'assistant',
                greeting: true,
                content: "Hello! I'm Nira, your Nirmanic assistant. I can help with public project and site information, general questions, or a document you attach for this chat."
            }];
            message.value = '';
            selectedFile.value = null;
            lastDocumentFile = null;
            uiError.value = '';
            if (fileInput.value) {
                fileInput.value.value = '';
            }
        };

        const getHistory = (endIndex = messages.value.length) => {
            const history = messages.value
                .slice(0, endIndex)
                .filter(item => !item.greeting && ['user', 'assistant'].includes(item.role))
                .slice(-12)
                .map(item => ({
                    role: item.role,
                    content: item.content.slice(-4000)
                }));

            while (history.length && history.reduce((total, item) => total + item.content.length, 0) > 12000) {
                history.shift();
            }

            return history;
        };

        const addError = text => {
            messages.value.push({
                id: `nira-error-${Date.now()}-${Math.random()}`,
                role: 'error',
                content: text
            });
        };

        const readErrorMessage = async response => {
            const text = await response.text();
            try {
                const payload = JSON.parse(text);
                return payload.message || `Nira could not complete the request (${response.status}).`;
            } catch {
                return `Nira could not complete the request (${response.status}).`;
            }
        };

        const requestAnswer = async (prompt, history, documentFile, userMessage) => {
            isLoading.value = true;
            uiError.value = '';
            activeController = new AbortController();
            const assistantMessage = {
                id: `nira-answer-${Date.now()}-${Math.random()}`,
                role: 'assistant',
                content: '',
                sources: []
            };
            messages.value.push(assistantMessage);
            activeAssistantId.value = assistantMessage.id;

            const formData = new FormData();
            formData.append('message', prompt);
            history.forEach((item, index) => {
                formData.append(`history[${index}][role]`, item.role);
                formData.append(`history[${index}][content]`, item.content);
            });
            if (documentFile) {
                formData.append('document', documentFile);
            }

            let completed = false;
            let streamError = '';

            const processEventBlock = block => {
                const data = block
                    .split(/\r?\n/)
                    .filter(line => line.startsWith('data:'))
                    .map(line => line.slice(5).trim())
                    .join('\n');

                if (!data) {
                    return;
                }

                let event;
                try {
                    event = JSON.parse(data);
                } catch {
                    streamError = 'Nira returned a malformed response. Please try again.';
                    completed = true;
                    return;
                }

                if (event.type === 'delta' && typeof event.content === 'string') {
                    assistantMessage.content += event.content;
                } else if (event.type === 'sources' && Array.isArray(event.sources)) {
                    assistantMessage.sources = event.sources;
                } else if (event.type === 'error') {
                    streamError = event.message || 'Nira could not complete the response.';
                    completed = true;
                } else if (event.type === 'done') {
                    completed = true;
                }
            };

            try {
                const token = getAuthToken();
                if (!token) {
                    isAuthenticated.value = false;
                    throw new Error('Your sign-in session has ended. Please sign in to continue.');
                }

                const response = await fetch(`${api.defaults.baseURL}/chatbot/chat`, {
                    method: 'POST',
                    headers: {
                        Authorization: `Bearer ${token}`,
                        Accept: 'text/event-stream'
                    },
                    body: formData,
                    signal: activeController.signal
                });

                if (!response.ok) {
                    if (response.status === 401) {
                        clearAuthSession();
                        isAuthenticated.value = false;
                    }
                    throw new Error(await readErrorMessage(response));
                }

                if (!response.body) {
                    throw new Error('Streaming is not supported by this browser.');
                }

                const reader = response.body.getReader();
                const decoder = new TextDecoder();
                let buffer = '';

                while (!completed) {
                    const { value, done } = await reader.read();
                    if (done) {
                        buffer += decoder.decode();
                        if (buffer.trim()) {
                            processEventBlock(buffer);
                        }
                        break;
                    }

                    buffer += decoder.decode(value, { stream: true });
                    let boundary;
                    while ((boundary = buffer.search(/\r?\n\r?\n/)) !== -1) {
                        const separator = buffer.match(/\r?\n\r?\n/)[0];
                        processEventBlock(buffer.slice(0, boundary));
                        buffer = buffer.slice(boundary + separator.length);
                        if (completed) {
                            break;
                        }
                    }
                }

                if (streamError) {
                    addError(streamError);
                } else if (!completed) {
                    addError('The response ended unexpectedly. Please try again.');
                }
            } catch (error) {
                if (error.name !== 'AbortError') {
                    addError(error.message || 'Nira could not complete the request. Please try again.');
                } else if (assistantMessage.content === '') {
                    assistantMessage.content = 'Response stopped.';
                }
            } finally {
                activeController = null;
                activeAssistantId.value = null;
                isLoading.value = false;
                if (userMessage) {
                    userMessage.documentAttached = Boolean(documentFile);
                }
            }
        };

        const sendMessage = async () => {
            const prompt = message.value.trim();
            if ((!prompt && !selectedFile.value) || isLoading.value) {
                return;
            }

            if (!isAuthenticated.value) {
                goToLogin();
                return;
            }

            const history = getHistory();
            const userMessage = {
                id: `nira-user-${Date.now()}-${Math.random()}`,
                role: 'user',
                content: prompt || 'Please review the attached document.'
            };
            messages.value.push(userMessage);
            message.value = '';

            const documentFile = selectedFile.value;
            selectedFile.value = null;
            if (fileInput.value) {
                fileInput.value.value = '';
            }
            lastDocumentFile = documentFile;

            await requestAnswer(userMessage.content, history, documentFile, userMessage);
        };

        const sendSuggestedMessage = suggestion => {
            message.value = suggestion;
            sendMessage();
        };

        const regenerateResponse = async () => {
            if (isLoading.value) {
                return;
            }

            const lastUserIndex = messages.value.map(item => item.role).lastIndexOf('user');
            if (lastUserIndex === -1) {
                return;
            }

            const userMessage = messages.value[lastUserIndex];
            const history = getHistory(lastUserIndex);
            messages.value.splice(lastUserIndex + 1);
            await requestAnswer(userMessage.content, history, lastDocumentFile, userMessage);
        };

        const selectDocument = event => {
            const file = event.target.files && event.target.files[0];
            if (!file) {
                return;
            }

            if (!/\.(pdf|docx|txt)$/i.test(file.name)) {
                uiError.value = 'Choose a PDF, DOCX, or TXT file. Legacy DOC files are not supported.';
                event.target.value = '';
                selectedFile.value = null;
                return;
            }
            if (file.size > 10 * 1024 * 1024) {
                uiError.value = 'The document must be 10 MB or smaller.';
                event.target.value = '';
                selectedFile.value = null;
                return;
            }

            uiError.value = '';
            selectedFile.value = file;
        };

        const removeAttachment = () => {
            selectedFile.value = null;
            if (fileInput.value) {
                fileInput.value.value = '';
            }
        };

        const showCopyStatus = text => {
            copyStatus.value = text;
            window.clearTimeout(copyStatusTimer);
            copyStatusTimer = window.setTimeout(() => {
                copyStatus.value = '';
            }, 1800);
        };

        const copyMessage = async content => {
            try {
                await navigator.clipboard.writeText(content);
                showCopyStatus('Response copied.');
            } catch {
                showCopyStatus('Clipboard access is unavailable in this browser.');
            }
        };

        const handleMessageClick = async event => {
            const button = event.target.closest('.nira-code-copy');
            if (!button) {
                return;
            }

            try {
                await navigator.clipboard.writeText(decodeURIComponent(button.dataset.code || ''));
                button.textContent = 'Copied';
                window.setTimeout(() => {
                    button.textContent = 'Copy code';
                }, 1400);
            } catch {
                showCopyStatus('Clipboard access is unavailable in this browser.');
            }
        };

        const onKeydown = event => {
            if (event.key === 'Escape' && isExploreOpen.value) {
                closeExplore();
                exploreToggle.value?.focus();
                return;
            }

            if (event.key === 'Escape' && isChatOpen.value) {
                toggleChat();
            }
        };

        onMounted(() => {
            window.addEventListener('auth-changed', handleAuthChanged);
            window.addEventListener('keydown', onKeydown);
            document.addEventListener('click', handleExploreOutsideClick);
        });

        onBeforeUnmount(() => {
            stopGeneration();
            window.removeEventListener('auth-changed', handleAuthChanged);
            window.removeEventListener('keydown', onKeydown);
            document.removeEventListener('click', handleExploreOutsideClick);
            window.clearTimeout(copyStatusTimer);
        });

        return {
            activeAssistantId,
            chatBody,
            copyMessage,
            copyStatus,
            fileInput,
            closeExplore,
            goToLogin,
            handleMessageClick,
            exploreMenuRoot,
            exploreToggle,
            isExploreActive,
            isExploreOpen,
            isAuthenticated,
            isChatOpen,
            isLoading,
            latestAssistantId,
            message,
            messages,
            regenerateResponse,
            removeAttachment,
            renderMarkdown,
            selectDocument,
            selectedFile,
            sendMessage,
            sendSuggestedMessage,
            startNewChat,
            stopGeneration,
            suggestions,
            toggleExplore,
            toggleChat,
            uiError
        };
    }
};

function getAuthToken() {
    return localStorage.getItem('auth_token') || sessionStorage.getItem('auth_token');
}

function clearAuthSession() {
    localStorage.removeItem('auth_token');
    sessionStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    sessionStorage.removeItem('auth_user');
    window.dispatchEvent(new Event('auth-changed'));
}

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[character]);
}
</script>

<style>
#ftco-navbar {
    overflow: visible;
}

.explore-nav-item {
    position: relative;
}

.explore-toggle {
    display: flex;
    align-items: center;
    border: 0;
    background: transparent;
    cursor: pointer;
    font: inherit;
}

.explore-toggle:focus-visible,
.explore-dropdown-link:focus-visible {
    outline: 2px solid #fd5f00;
    outline-offset: 2px;
}

.explore-dropdown-menu {
    position: absolute;
    top: 100%;
    left: 0;
    z-index: 1100;
    min-width: 190px;
    margin: 0;
    padding: 8px 0;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 4px;
    background: #fff;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.16);
    list-style: none;
}

#ftco-navbar .explore-dropdown-menu .explore-dropdown-link {
    display: block;
    padding: 9px 16px;
    color: #333;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: normal;
    text-transform: none;
}

#ftco-navbar .explore-dropdown-menu .explore-dropdown-link:hover,
#ftco-navbar .explore-dropdown-menu .explore-dropdown-link.active {
    background: #f5f5f5;
    color: #fd5f00;
}

@media (max-width: 991.98px) {
    .explore-dropdown-menu {
        position: static;
        min-width: 100%;
        padding: 0;
        border: 0;
        background: transparent;
        box-shadow: none;
    }

    #ftco-navbar .explore-dropdown-menu .explore-dropdown-link {
        padding-left: 30px;
        color: rgba(255, 255, 255, 0.82);
    }

    #ftco-navbar .explore-dropdown-menu .explore-dropdown-link:hover,
    #ftco-navbar .explore-dropdown-menu .explore-dropdown-link.active {
        background: transparent;
        color: #fff;
    }
}

.nira-button {
    border: none;
    cursor: pointer;
}

.nira-chat-window {
    position: fixed;
    right: 24px;
    bottom: 24px;
    z-index: 9999;
    display: flex;
    flex-direction: column;
    width: min(440px, calc(100vw - 32px));
    height: min(680px, calc(100vh - 40px));
    overflow: hidden;
    border: 1px solid rgba(30, 40, 50, 0.1);
    border-radius: 16px;
    background: #fff;
    box-shadow: 0 18px 60px rgba(17, 24, 39, 0.24);
    color: #242a31;
    font-family: inherit;
}

.nira-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 16px;
    background: #fd5f00;
    color: #fff;
}

.nira-brand,
.nira-header-actions,
.nira-compose {
    display: flex;
    align-items: center;
}

.nira-brand {
    gap: 11px;
}

.nira-brand strong {
    display: block;
    font-size: 15px;
    line-height: 1.4;
}

.nira-brand small {
    display: block;
    color: rgba(255, 255, 255, 0.82);
    font-size: 11px;
}

.nira-avatar {
    display: grid;
    width: 38px;
    height: 38px;
    place-items: center;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.19);
    font-size: 17px;
}

.nira-header-actions {
    gap: 5px;
}

.nira-icon-btn,
.nira-attachment button {
    display: grid;
    width: 34px;
    height: 34px;
    place-items: center;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: #fff;
    cursor: pointer;
}

.nira-icon-btn:hover,
.nira-icon-btn:focus-visible {
    background: rgba(255, 255, 255, 0.18);
}

.nira-body {
    flex: 1;
    overflow-y: auto;
    padding: 18px 15px;
    background: #f7f8fa;
}

.nira-message-row {
    display: flex;
    margin-bottom: 12px;
}

.user-row {
    justify-content: flex-end;
}

.assistant-row,
.error-row {
    justify-content: flex-start;
}

.nira-message {
    max-width: 88%;
    padding: 11px 13px;
    border-radius: 13px;
    font-size: 13px;
    line-height: 1.6;
    overflow-wrap: anywhere;
}

.user-message {
    border-bottom-right-radius: 4px;
    background: #303943;
    color: #fff;
    white-space: pre-wrap;
}

.assistant-message {
    border: 1px solid #e8ebef;
    border-bottom-left-radius: 4px;
    background: #fff;
    color: #303943;
}

.error-message {
    border: 1px solid #f4c7c7;
    background: #fff2f2;
    color: #8e2525;
}

.nira-markdown p {
    margin: 0 0 9px;
}

.nira-markdown p:last-child,
.nira-markdown ul:last-child,
.nira-markdown ol:last-child {
    margin-bottom: 0;
}

.nira-markdown a {
    color: #d84f00;
    text-decoration: underline;
}

.nira-markdown ul,
.nira-markdown ol {
    padding-left: 20px;
}

.nira-markdown .nira-code-block {
    position: relative;
    margin: 9px 0;
}

.nira-markdown .nira-code-block pre {
    overflow-x: auto;
    margin: 0;
    padding: 28px 11px 11px;
    border-radius: 8px;
    background: #f0f2f5;
    font-size: 11px;
}

.nira-markdown .nira-code-copy {
    position: absolute;
    top: 5px;
    right: 6px;
    z-index: 1;
    padding: 2px 7px;
    border: 1px solid #d5d9de;
    border-radius: 5px;
    background: #fff;
    color: #4b5563;
    cursor: pointer;
    font-size: 10px;
}

.nira-markdown .hljs-keyword,
.nira-markdown .hljs-selector-tag,
.nira-markdown .hljs-literal {
    color: #8b3fbf;
}

.nira-markdown .hljs-string,
.nira-markdown .hljs-attr {
    color: #137547;
}

.nira-markdown .hljs-comment {
    color: #79838e;
}

.nira-markdown .hljs-number,
.nira-markdown .hljs-built_in {
    color: #b14c16;
}

.nira-sources {
    display: grid;
    gap: 3px;
    margin-top: 10px;
    padding-top: 8px;
    border-top: 1px solid #eceff2;
    font-size: 11px;
}

.nira-sources a {
    overflow: hidden;
    color: #c94d08;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.nira-message-actions {
    display: flex;
    gap: 12px;
    margin-top: 8px;
    padding-top: 7px;
    border-top: 1px solid #f0f1f3;
}

.nira-message-actions button {
    padding: 0;
    border: 0;
    background: transparent;
    color: #69727d;
    cursor: pointer;
    font-size: 11px;
}

.nira-message-actions button:hover {
    color: #d84f00;
}

.nira-typing {
    display: flex;
    gap: 4px;
    padding: 3px 1px;
}

.nira-typing span {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #fd5f00;
    animation: nira-pulse 1s infinite ease-in-out;
}

.nira-typing span:nth-child(2) {
    animation-delay: 0.15s;
}

.nira-typing span:nth-child(3) {
    animation-delay: 0.3s;
}

@keyframes nira-pulse {
    0%, 60%, 100% { opacity: 0.35; transform: translateY(0); }
    30% { opacity: 1; transform: translateY(-3px); }
}

.nira-suggestions {
    display: grid;
    gap: 7px;
    margin: 5px 0 12px;
}

.nira-suggestions p {
    margin: 0;
    color: #68717b;
    font-size: 12px;
}

.nira-suggestions button {
    padding: 8px 10px;
    border: 1px solid #e1e5e9;
    border-radius: 9px;
    background: #fff;
    color: #424a54;
    cursor: pointer;
    font-size: 12px;
    text-align: left;
}

.nira-suggestions button:hover {
    border-color: #fd5f00;
    color: #d84f00;
}

.nira-copy-status {
    margin: 8px 0;
    color: #59636f;
    font-size: 11px;
    text-align: center;
}

.nira-inline-error {
    padding: 8px 14px;
    background: #fff3f0;
    color: #9c341d;
    font-size: 12px;
}

.nira-login-prompt {
    padding: 28px 25px 32px;
    text-align: center;
}

.nira-login-prompt > i {
    color: #fd5f00;
    font-size: 25px;
}

.nira-login-prompt h3 {
    margin: 11px 0 7px;
    color: #242a31;
    font-size: 17px;
}

.nira-login-prompt p {
    margin-bottom: 16px;
    color: #707985;
    font-size: 12px;
    line-height: 1.6;
}

.nira-login-prompt button {
    padding: 9px 20px;
    border: 0;
    border-radius: 7px;
    background: #fd5f00;
    color: #fff;
    cursor: pointer;
    font-weight: 600;
}

.nira-footer {
    padding: 10px 12px 9px;
    border-top: 1px solid #eceff2;
    background: #fff;
}

.nira-attachment {
    display: flex;
    align-items: center;
    gap: 7px;
    max-width: 100%;
    margin-bottom: 8px;
    padding: 5px 7px;
    border-radius: 6px;
    background: #f5f6f7;
    color: #525d68;
    font-size: 11px;
}

.nira-attachment span {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.nira-attachment button {
    width: 24px;
    height: 24px;
    color: #525d68;
}

.nira-compose {
    gap: 8px;
    min-height: 43px;
    padding: 4px 5px;
    border: 1px solid #e2e5e9;
    border-radius: 11px;
}

.nira-attach-btn,
.nira-send-btn,
.nira-stop-btn {
    display: grid;
    flex: 0 0 33px;
    width: 33px;
    height: 33px;
    place-items: center;
    border: 0;
    border-radius: 8px;
    background: transparent;
    color: #747d88;
    cursor: pointer;
}

.nira-attach-btn:hover {
    color: #fd5f00;
}

.nira-send-btn,
.nira-stop-btn {
    background: #fd5f00;
    color: #fff;
}

.nira-send-btn:disabled {
    background: #e5e7eb;
    color: #9299a2;
    cursor: not-allowed;
}

.nira-compose textarea {
    flex: 1;
    min-width: 0;
    max-height: 105px;
    resize: none;
    border: 0;
    outline: none;
    color: #303943;
    font-size: 13px;
    line-height: 1.5;
}

.nira-compose textarea:disabled {
    background: #fff;
}

.nira-footer > small {
    display: block;
    margin-top: 6px;
    color: #858d97;
    font-size: 9px;
    text-align: center;
}

.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
}

@media (max-width: 480px) {
    .nira-chat-window {
        right: 8px;
        bottom: 8px;
        width: calc(100vw - 16px);
        height: min(680px, calc(100vh - 16px));
        border-radius: 13px;
    }
}
</style>
