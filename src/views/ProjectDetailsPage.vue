<template>
    <HeaderComponent />
    <NavComponent />

    <section class="ftco-section project-details-page">
        <div class="container">
            <div v-if="loading" class="row justify-content-center py-5" aria-live="polite">
                <div class="col-12 text-center">
                    <div class="spinner-border text-primary" role="status">
                        <span class="sr-only">Loading project details...</span>
                    </div>
                    <p class="mt-3 mb-0">Loading project details...</p>
                </div>
            </div>

            <div v-else-if="notFound" class="row justify-content-center py-5">
                <div class="col-md-8 text-center">
                    <div class="card project-message-card">
                        <div class="card-body p-5">
                            <span class="fa fa-building-o project-message-icon mb-3"></span>
                            <h2>Project Not Found</h2>
                            <p class="text-muted mb-4">
                                This project may have been removed or is no longer available.
                            </p>
                            <router-link to="/projects" class="btn btn-primary">
                                Browse Projects
                            </router-link>
                        </div>
                    </div>
                </div>
            </div>

            <div v-else-if="errorMessage" class="row justify-content-center py-5">
                <div class="col-md-8 text-center">
                    <div class="alert alert-danger" role="alert">
                        {{ errorMessage }}
                    </div>
                    <button type="button" class="btn btn-primary mr-2" @click="loadProject">
                        Try Again
                    </button>
                    <router-link to="/projects" class="btn btn-outline-secondary">
                        Back to Projects
                    </router-link>
                </div>
            </div>

            <template v-else-if="project">
                <div class="project-hero card mb-5">
                    <div class="project-hero-image">
                        <img
                            :src="projectImage"
                            :alt="project.project_name"
                            @error="useFallbackImage"
                        >
                    </div>
                    <div class="project-hero-overlay">
                        <div class="project-hero-content">
                            <span v-if="project.status" class="badge project-status-badge mb-3">
                                {{ project.status }}
                            </span>
                            <h1>{{ project.project_name }}</h1>
                            <p v-if="project.project_code" class="project-code">
                                Project {{ project.project_code }}
                            </p>
                            <p class="project-location mb-0">
                                <span class="fa fa-map-marker mr-2"></span>
                                {{ project.site_address }}
                                <span v-if="project.city">, {{ project.city }}</span>
                            </p>
                        </div>
                    </div>
                </div>

                <div class="row">
                    <div class="col-lg-8 mb-4">
                        <section class="card project-details-card h-100">
                            <div class="card-body p-4">
                                <span class="subheading">Project Overview</span>
                                <h2 class="section-title">{{ project.project_name }}</h2>
                                <p v-if="project.description" class="project-description">
                                    {{ project.description }}
                                </p>
                                <p v-else class="text-muted">
                                    Project description is not available.
                                </p>

                                <div class="row project-facts">
                                    <div class="col-sm-6 mb-3">
                                        <span class="fact-label">Address</span>
                                        <p>{{ project.site_address || 'Not provided' }}</p>
                                    </div>
                                    <div v-if="project.city" class="col-sm-6 mb-3">
                                        <span class="fact-label">City</span>
                                        <p>{{ project.city }}</p>
                                    </div>
                                    <div v-if="project.country" class="col-sm-6 mb-3">
                                        <span class="fact-label">Country</span>
                                        <p>{{ project.country }}</p>
                                    </div>
                                    <div v-if="project.project_type" class="col-sm-6 mb-3">
                                        <span class="fact-label">Project Type</span>
                                        <p>{{ project.project_type }}</p>
                                    </div>
                                    <div v-if="project.category" class="col-sm-6 mb-3">
                                        <span class="fact-label">Category</span>
                                        <p>{{ project.category }}</p>
                                    </div>
                                    <div v-if="project.project_manager_name" class="col-sm-6 mb-3">
                                        <span class="fact-label">Project Manager</span>
                                        <p>{{ project.project_manager_name }}</p>
                                    </div>
                                    <div v-if="project.client_name" class="col-sm-6 mb-3">
                                        <span class="fact-label">Client</span>
                                        <p>{{ project.client_name }}</p>
                                    </div>
                                    <div v-if="project.start_date" class="col-sm-6 mb-3">
                                        <span class="fact-label">Start Date</span>
                                        <p>{{ formatDate(project.start_date) }}</p>
                                    </div>
                                    <div v-if="project.expected_end_date" class="col-sm-6 mb-3">
                                        <span class="fact-label">Expected Completion</span>
                                        <p>{{ formatDate(project.expected_end_date) }}</p>
                                    </div>
                                    <div v-if="project.actual_end_date" class="col-sm-6 mb-3">
                                        <span class="fact-label">Actual Completion</span>
                                        <p>{{ formatDate(project.actual_end_date) }}</p>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>

                    <div class="col-lg-4 mb-4">
                        <section class="card project-details-card h-100">
                            <div class="card-body p-4">
                                <span class="subheading">Project Progress</span>
                                <div class="d-flex justify-content-between align-items-center mt-3">
                                    <h2 class="section-title mb-0">Progress</h2>
                                    <strong v-if="project.progress !== null && project.progress !== undefined"
                                            class="project-progress-value">
                                        {{ project.progress }}%
                                    </strong>
                                </div>
                                <div v-if="project.progress !== null && project.progress !== undefined"
                                     class="progress project-progress-bar mt-3"
                                     role="progressbar"
                                     :aria-valuenow="project.progress"
                                     aria-valuemin="0"
                                     aria-valuemax="100">
                                    <div class="progress-bar"
                                         :style="{ width: `${project.progress}%` }"></div>
                                </div>
                                <p v-else class="text-muted mt-3 mb-0">
                                    Progress has not been recorded.
                                </p>
                                <div v-if="project.status" class="mt-4">
                                    <span class="fact-label">Current Status</span>
                                    <span class="badge ml-2" :class="statusBadgeClass(project.status)">
                                        {{ project.status }}
                                    </span>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>

                <div class="project-detail-tabs mb-4"
                     role="tablist"
                     aria-label="Project details">
                    <button id="project-tab-specifications"
                            ref="specificationsTab"
                            type="button"
                            role="tab"
                            class="project-detail-tab"
                            aria-controls="project-panel-specifications"
                            :aria-selected="activeProjectTab === 'specifications'"
                            :tabindex="activeProjectTab === 'specifications' ? 0 : -1"
                            @click="selectProjectTab('specifications')"
                            @keydown="handleProjectTabKeydown($event, 'specifications')">
                        <i class="fa fa-building-o mr-2" aria-hidden="true"></i>
                        Project Specifications
                    </button>
                    <button id="project-tab-properties"
                            ref="propertiesTab"
                            type="button"
                            role="tab"
                            class="project-detail-tab"
                            aria-controls="project-panel-properties"
                            :aria-selected="activeProjectTab === 'properties'"
                            :tabindex="activeProjectTab === 'properties' ? 0 : -1"
                            @click="selectProjectTab('properties')"
                            @keydown="handleProjectTabKeydown($event, 'properties')">
                        <i class="fa fa-home mr-2" aria-hidden="true"></i>
                        Project Properties
                    </button>
                    <button id="project-tab-documents"
                            ref="documentsTab"
                            type="button"
                            role="tab"
                            class="project-detail-tab"
                            aria-controls="project-panel-documents"
                            :aria-selected="activeProjectTab === 'documents'"
                            :tabindex="activeProjectTab === 'documents' ? 0 : -1"
                            @click="selectProjectTab('documents')"
                            @keydown="handleProjectTabKeydown($event, 'documents')">
                        <i class="fa fa-file-pdf-o mr-2" aria-hidden="true"></i>
                        Approved Documents
                    </button>
                </div>

                <div id="project-panel-specifications"
                     v-show="activeProjectTab === 'specifications'"
                     class="project-tab-panel"
                     role="tabpanel"
                     tabindex="0"
                     aria-labelledby="project-tab-specifications">
                    <p v-if="!hasProjectSpecifications" class="text-muted mb-4">
                        Project specifications are not currently available.
                    </p>

                <section v-if="project.building_plans && project.building_plans.length"
                         class="card project-details-card mb-4">
                    <div class="card-body p-4">
                        <span class="subheading">Project Specifications</span>
                        <h2 class="section-title">Building Plan &amp; Facilities</h2>

                        <article v-for="building in project.building_plans"
                                 :key="building.code"
                                 class="border rounded p-3 mb-4">
                            <div class="mb-3">
                                <h3 v-if="hasValue(building.name)" class="site-title mb-1">
                                    {{ building.name }}
                                </h3>
                                <p v-if="hasValue(building.code)" class="text-muted mb-1">{{ building.code }}</p>
                                <p v-if="hasValue(building.description)" class="mb-0">{{ building.description }}</p>
                            </div>

                            <h4 v-if="hasAnyValue(building.building_type, building.structure_type, building.total_floors,
                                                  building.total_flats, building.ground_floor_available,
                                                  building.basement_available, building.basement_count)"
                                class="h5">Building Information</h4>
                            <div v-if="hasAnyValue(building.building_type, building.structure_type, building.total_floors,
                                                   building.total_flats, building.ground_floor_available,
                                                   building.basement_available, building.basement_count)"
                                 class="row project-facts">
                                <div v-if="hasValue(building.building_type)" class="col-sm-6 col-lg-4 mb-3">
                                    <span class="fact-label">Building Type</span>
                                    <p>{{ building.building_type }}</p>
                                </div>
                                <div v-if="hasValue(building.structure_type)" class="col-sm-6 col-lg-4 mb-3">
                                    <span class="fact-label">Structure Type</span>
                                    <p>{{ building.structure_type }}</p>
                                </div>
                                <div v-if="hasValue(building.total_floors)" class="col-sm-6 col-lg-4 mb-3">
                                    <span class="fact-label">Total Floors</span>
                                    <p>{{ building.total_floors }}</p>
                                </div>
                                <div v-if="hasValue(building.total_flats)" class="col-sm-6 col-lg-4 mb-3">
                                    <span class="fact-label">Total Flats</span>
                                    <p>{{ building.total_flats }}</p>
                                </div>
                                <div v-if="hasValue(building.ground_floor_available)" class="col-sm-6 col-lg-4 mb-3">
                                    <span class="fact-label">Ground Floor</span>
                                    <p>{{ availabilityLabel(building.ground_floor_available) }}</p>
                                </div>
                                <div v-if="hasValue(building.basement_available)" class="col-sm-6 col-lg-4 mb-3">
                                    <span class="fact-label">Basement Available</span>
                                    <p>{{ availabilityLabel(building.basement_available) }}</p>
                                </div>
                                <div v-if="hasValue(building.basement_count)" class="col-sm-6 col-lg-4 mb-3">
                                    <span class="fact-label">Basement Floors</span>
                                    <p>{{ building.basement_count }}</p>
                                </div>
                            </div>

                            <h4 v-if="hasAnyValue(building.parking_available, building.parking_spaces, building.parking_type,
                                                  building.lift_available, building.lift_count)"
                                class="h5">Parking &amp; Lifts</h4>
                            <div v-if="hasAnyValue(building.parking_available, building.parking_spaces, building.parking_type,
                                                   building.lift_available, building.lift_count)"
                                 class="row project-facts">
                                <div v-if="hasValue(building.parking_available)" class="col-sm-6 col-lg-4 mb-3">
                                    <span class="fact-label">Parking Available</span>
                                    <p>{{ availabilityLabel(building.parking_available) }}</p>
                                </div>
                                <div v-if="hasValue(building.parking_spaces)" class="col-sm-6 col-lg-4 mb-3">
                                    <span class="fact-label">Parking Spaces</span>
                                    <p>{{ building.parking_spaces }}</p>
                                </div>
                                <div v-if="hasValue(building.parking_type)" class="col-sm-6 col-lg-4 mb-3">
                                    <span class="fact-label">Parking Type</span>
                                    <p>{{ building.parking_type }}</p>
                                </div>
                                <div v-if="hasValue(building.lift_available)" class="col-sm-6 col-lg-4 mb-3">
                                    <span class="fact-label">Lift Available</span>
                                    <p>{{ availabilityLabel(building.lift_available) }}</p>
                                </div>
                                <div v-if="hasValue(building.lift_count)" class="col-sm-6 col-lg-4 mb-3">
                                    <span class="fact-label">Number of Lifts</span>
                                    <p>{{ building.lift_count }}</p>
                                </div>
                            </div>

                            <h4 v-if="building.facilities && building.facilities.length" class="h5">
                                Building Facilities
                            </h4>
                            <div v-if="building.facilities && building.facilities.length" class="row project-facts">
                                <div v-for="facility in building.facilities"
                                     :key="facility.name"
                                     class="col-sm-6 col-lg-4 mb-3">
                                    <span class="fact-label">{{ facility.name }}</span>
                                    <p>
                                        <span v-if="hasValue(facility.available)">
                                            {{ availabilityLabel(facility.available) }}
                                        </span>
                                        <span v-if="hasValue(facility.quantity)">
                                            ({{ facility.quantity }})
                                        </span>
                                    </p>
                                </div>
                            </div>
                            <div v-if="building.other_facilities && building.other_facilities.length"
                                 class="mb-4">
                                <span class="fact-label">Other Available Facilities</span>
                                <ul class="project-facilities mb-0">
                                    <li v-for="facility in building.other_facilities"
                                        :key="facility.name">
                                        {{ facility.name }}
                                        <span v-if="facility.quantity">({{ facility.quantity }})</span>
                                        <small v-if="hasValue(facility.category)" class="text-muted">
                                            — {{ facility.category }}
                                        </small>
                                    </li>
                                </ul>
                            </div>

                            <div v-if="building.floors && building.floors.length">
                                <h4 class="h5">Floors &amp; Flats</h4>
                                <article v-for="floor in building.floors"
                                         :key="`${building.code}-${floor.number}`"
                                         class="border rounded p-3 mb-3">
                                    <div class="d-flex justify-content-between flex-wrap mb-2">
                                        <h5 class="mb-1">
                                            <span v-if="hasValue(floor.name)">{{ floor.name }}</span>
                                            <small v-if="hasValue(floor.type)" class="text-muted">
                                                ({{ floor.type }})
                                            </small>
                                        </h5>
                                        <span v-if="hasValue(floor.flat_count)">
                                            {{ floor.flat_count }} flats
                                        </span>
                                    </div>
                                    <p v-if="hasValue(floor.area)" class="text-muted mb-2">
                                        Floor area: {{ floor.area }} {{ floor.area_unit }}
                                    </p>
                                    <p v-if="hasValue(floor.description)" class="mb-2">{{ floor.description }}</p>

                                    <div v-for="flat in floor.flats"
                                         :key="`${floor.number}-${flat.number}`"
                                         class="bg-light rounded p-3 mb-2">
                                        <div class="d-flex justify-content-between flex-wrap">
                                            <strong v-if="hasAnyValue(flat.number, flat.name)">
                                                <span v-if="hasValue(flat.number)">Flat {{ flat.number }}</span>
                                                <span v-if="hasValue(flat.name)">— {{ flat.name }}</span>
                                            </strong>
                                            <span v-if="hasValue(flat.area)">
                                                {{ flat.area }} {{ flat.area_unit }}
                                            </span>
                                        </div>
                                        <div v-if="hasAnyValue(flat.bedroom_count, flat.master_bedroom_count,
                                                               flat.bathroom_count, flat.balcony_count,
                                                               flat.kitchen_count, flat.living_room_count,
                                                               flat.dining_room_count)"
                                             class="row mt-2">
                                            <div v-if="hasValue(flat.bedroom_count)" class="col-sm-6 col-lg-4">
                                                Bedrooms: {{ flat.bedroom_count }}
                                            </div>
                                            <div v-if="hasValue(flat.master_bedroom_count)" class="col-sm-6 col-lg-4">
                                                Master Bedrooms: {{ flat.master_bedroom_count }}
                                            </div>
                                            <div v-if="hasValue(flat.bathroom_count)" class="col-sm-6 col-lg-4">
                                                Bathrooms: {{ flat.bathroom_count }}
                                            </div>
                                            <div v-if="hasValue(flat.balcony_count)" class="col-sm-6 col-lg-4">
                                                Balconies: {{ flat.balcony_count }}
                                            </div>
                                            <div v-if="hasValue(flat.kitchen_count)" class="col-sm-6 col-lg-4">
                                                Kitchen: Yes ({{ flat.kitchen_count }})
                                            </div>
                                            <div v-if="hasValue(flat.living_room_count)" class="col-sm-6 col-lg-4">
                                                Living Rooms: {{ flat.living_room_count }}
                                            </div>
                                            <div v-if="hasValue(flat.dining_room_count)" class="col-sm-6 col-lg-4">
                                                Dining Rooms: {{ flat.dining_room_count }}
                                            </div>
                                        </div>
                                        <p v-if="hasValue(flat.description)" class="mt-2 mb-0">{{ flat.description }}</p>
                                        <ul v-if="roomsWithDetails(flat.rooms).length" class="project-facilities mt-2 mb-0">
                                            <li v-for="(room, index) in roomsWithDetails(flat.rooms)"
                                                :key="`${flat.number}-${room.name}-${index}`">
                                                <template v-if="hasValue(room.name)">{{ room.name }}</template>
                                                <span v-if="hasValue(room.area)">: {{ room.area }} {{ room.area_unit }}</span>
                                                <span v-if="room.length && room.width"> — {{ room.length }} &times; {{ room.width }} {{ room.area_unit }}</span>
                                                <span v-if="room.attached_bathroom"> — Attached bathroom</span>
                                                <span v-if="hasValue(room.flooring_type)"> — {{ room.flooring_type }} flooring</span>
                                                <span v-if="hasValue(room.ceiling_type)"> — {{ room.ceiling_type }} ceiling</span>
                                                <span v-if="hasValue(room.wall_finish)"> — {{ room.wall_finish }} wall finish</span>
                                                <span v-if="hasValue(room.ac_provision)"> — AC: {{ room.ac_provision }}</span>
                                                <span v-if="hasValue(room.electrical_provision)"> — Electrical: {{ room.electrical_provision }}</span>
                                                <span v-if="hasValue(room.plumbing_provision)"> — Plumbing: {{ room.plumbing_provision }}</span>
                                                <span v-if="hasValue(room.ventilation_details)"> — {{ room.ventilation_details }}</span>
                                                <span v-if="hasValue(room.description)"> — {{ room.description }}</span>
                                            </li>
                                        </ul>
                                        <div v-if="flat.booking_eligible" class="mt-3">
                                            <button v-if="flat.booking_available"
                                                    type="button"
                                                    class="btn btn-primary btn-sm"
                                                    :disabled="booking.loading && booking.flatId === flat.id"
                                                    @click="openBooking(flat)">
                                                {{ booking.loading && booking.flatId === flat.id ? 'Loading...' : 'Book Now!' }}
                                            </button>
                                            <button v-else
                                                    type="button"
                                                    class="btn btn-secondary btn-sm"
                                                    disabled>
                                                Already Booked!
                                            </button>
                                        </div>
                                    </div>
                                    <div v-if="floor.common_areas && floor.common_areas.length" class="mt-3">
                                        <strong>Common Areas</strong>
                                        <ul class="project-facilities mb-0">
                                            <li v-for="area in floor.common_areas" :key="area.name">
                                                <span v-if="hasValue(area.name)">{{ area.name }}</span>
                                                <span v-if="hasValue(area.type)">— {{ area.type }}</span>
                                                <span v-if="hasValue(area.area)">— {{ area.area }} {{ area.area_unit }}</span>
                                                <span v-if="hasValue(area.description)"> — {{ area.description }}</span>
                                            </li>
                                        </ul>
                                    </div>
                                </article>
                            </div>
                            <p v-else class="text-muted mb-0">Floor and flat details have not been recorded.</p>
                        </article>
                    </div>
                </section>

                <section v-if="project.milestones && project.milestones.length"
                         class="card project-details-card mb-4">
                    <div class="card-body p-4">
                        <span class="subheading">Project Timeline</span>
                        <h2 class="section-title">Milestones</h2>
                        <div class="table-responsive">
                            <table class="table table-hover mb-0">
                                <thead>
                                    <tr>
                                        <th>Milestone</th>
                                        <th>Start</th>
                                        <th>Due</th>
                                        <th>Status</th>
                                        <th>Progress</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="(milestone, index) in project.milestones"
                                        :key="`${milestone.name}-${index}`">
                                        <td>{{ milestone.name }}</td>
                                        <td>{{ milestone.start_date ? formatDate(milestone.start_date) : '—' }}</td>
                                        <td>
                                            {{ milestone.due_date
                                                ? formatDate(milestone.due_date)
                                                : (milestone.completed_date ? formatDate(milestone.completed_date) : '—') }}
                                        </td>
                                        <td>
                                            <span v-if="milestone.status"
                                                  class="badge"
                                                  :class="statusBadgeClass(milestone.status)">
                                                {{ milestone.status }}
                                            </span>
                                            <span v-else class="text-muted">Not recorded</span>
                                        </td>
                                        <td>
                                            <div v-if="milestone.progress !== null && milestone.progress !== undefined"
                                                 class="d-flex align-items-center milestone-progress">
                                                <div class="progress flex-grow-1 mr-2">
                                                    <div class="progress-bar"
                                                         :style="{ width: `${milestone.progress}%` }"></div>
                                                </div>
                                                <small>{{ milestone.progress }}%</small>
                                            </div>
                                            <span v-else class="text-muted">Not recorded</span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                <section v-if="project.sites && project.sites.length"
                         class="mb-4">
                    <div class="mb-3">
                        <span class="subheading">Project Locations</span>
                        <h2 class="section-title">Related Sites</h2>
                    </div>
                    <div class="row">
                        <div v-for="site in project.sites"
                             :key="site.code"
                             class="col-md-6 col-lg-4 mb-3">
                            <article class="card project-details-card h-100">
                                <div class="card-body p-4">
                                    <div class="d-flex justify-content-between align-items-start">
                                        <h3 class="site-title">{{ site.name }}</h3>
                                        <span v-if="site.status"
                                              class="badge"
                                              :class="statusBadgeClass(site.status)">
                                            {{ site.status }}
                                        </span>
                                    </div>
                                    <p v-if="site.code" class="text-muted mb-2">
                                        {{ site.code }}
                                    </p>
                                    <p class="mb-0">
                                        {{ site.address }}
                                        <span v-if="site.area">, {{ site.area }}</span>
                                        <span v-if="site.city">, {{ site.city }}</span>
                                        <span v-if="site.district">, {{ site.district }}</span>
                                        <span v-if="site.country">, {{ site.country }}</span>
                                    </p>
                                </div>
                            </article>
                        </div>
                    </div>
                </section>

                <section v-if="project.gallery && project.gallery.length"
                         class="mb-4">
                    <div class="mb-3">
                        <span class="subheading">Project Photos</span>
                        <h2 class="section-title">Gallery</h2>
                    </div>
                    <div class="row">
                        <div v-for="(image, index) in project.gallery"
                             :key="image.id || image.url || index"
                             class="col-6 col-md-4 mb-3">
                            <img :src="image.url || image"
                                 :alt="image.alt || `${project.project_name} photo`"
                                 class="img-fluid project-gallery-image">
                        </div>
                    </div>
                </section>

                <section v-if="project.facilities && project.facilities.length"
                         class="card project-details-card mb-4">
                    <div class="card-body p-4">
                        <span class="subheading">Additional Information</span>
                        <h2 class="section-title">Facilities</h2>
                        <ul class="project-facilities">
                            <li v-for="facility in project.facilities"
                                :key="facility.id || facility.name || facility">
                                {{ facility.name || facility }}
                            </li>
                        </ul>
                    </div>
                </section>
                </div>

                <div id="project-panel-properties"
                     v-show="activeProjectTab === 'properties'"
                     class="project-tab-panel"
                     role="tabpanel"
                     tabindex="0"
                     aria-labelledby="project-tab-properties">
                <section class="project-properties-section mb-4">
                    <div class="mb-3">
                        <span class="subheading">Project Properties</span>
                        <h2 class="section-title">Properties in this Project</h2>
                    </div>
                    <div v-if="project.external_properties && project.external_properties.length"
                         class="row">
                        <div v-for="property in project.external_properties"
                             :key="property.id"
                             class="col-md-6 col-lg-4 mb-3">
                            <article class="card project-details-card h-100">
                                <img v-if="property.image_url"
                                     :src="property.image_url"
                                     :alt="property.title"
                                     class="card-img-top project-property-image">
                                <div class="card-body p-4">
                                    <span v-if="property.category" class="badge badge-light">
                                        {{ property.category }}
                                    </span>
                                    <h3 class="site-title mt-2">{{ property.title }}</h3>
                                    <p v-if="property.location" class="text-muted mb-2">
                                        {{ property.location }}
                                    </p>
                                    <p v-if="property.site && property.site.name" class="small text-muted mb-2">
                                        {{ property.site.name }}
                                    </p>
                                    <p v-if="property.description" class="mb-3">
                                        {{ property.description }}
                                    </p>
                                    <p v-if="property.area" class="mb-1">
                                        <strong>Area:</strong> {{ property.area }} {{ property.area_unit }}
                                    </p>
                                    <p v-if="property.length || property.width" class="mb-0">
                                        <strong>Dimensions:</strong>
                                        {{ property.length || '—' }} × {{ property.width || '—' }}
                                        {{ property.dimension_unit }}
                                    </p>
                                    <ul v-if="property.features && property.features.length"
                                        class="project-facilities mt-3 mb-0">
                                        <li v-for="(feature, index) in property.features"
                                            :key="`${feature.name}-${index}`">
                                            <strong>{{ feature.name }}:</strong> {{ feature.value }}
                                        </li>
                                    </ul>
                                </div>
                            </article>
                        </div>
                    </div>
                    <p v-else class="text-muted mb-0">
                        No public properties are currently listed for this project.
                    </p>
                </section>
                </div>

                <div id="project-panel-documents"
                     v-show="activeProjectTab === 'documents'"
                     class="project-tab-panel"
                     role="tabpanel"
                     tabindex="0"
                     aria-labelledby="project-tab-documents">
                <section class="project-floor-plans-section mb-4">
                    <div class="mb-3">
                        <span class="subheading">Approved Documents</span>
                        <h2 class="section-title">Floor Plans</h2>
                    </div>
                    <div v-if="project.floor_plans && project.floor_plans.length"
                         class="row">
                        <div v-for="plan in project.floor_plans"
                             :key="plan.id"
                             class="col-md-6 col-lg-4 mb-3">
                            <article class="card project-details-card h-100">
                                <div class="card-body p-4 d-flex flex-column">
                                    <div class="project-floor-plan-icon mb-2">
                                        <i class="fa fa-file-pdf-o" aria-hidden="true"></i>
                                        <span class="document-type ml-2">{{ plan.document_type }}</span>
                                    </div>
                                    <h3 class="site-title">{{ plan.title }}</h3>
                                    <p v-if="plan.project_name" class="text-muted mb-1">
                                        {{ plan.project_name }}
                                    </p>
                                    <p v-if="plan.building_name || plan.floor_name" class="small text-muted mb-2">
                                        {{ plan.building_name }}<span v-if="plan.building_name && plan.floor_name"> · </span>{{ plan.floor_name }}
                                    </p>
                                    <p v-if="plan.description" class="mb-3">
                                        {{ plan.description }}
                                    </p>
                                    <div class="project-floor-plan-actions mt-auto">
                                        <a class="btn btn-outline-primary"
                                           :href="plan.preview_url"
                                           target="_blank"
                                           rel="noopener noreferrer">
                                            View PDF
                                        </a>
                                        <a class="btn btn-primary"
                                           :href="plan.download_url">
                                            Download
                                        </a>
                                    </div>
                                </div>
                            </article>
                        </div>
                    </div>
                    <p v-else class="text-muted mb-0">
                        No public floor plans are currently available for this project.
                    </p>
                </section>
                </div>
            </template>
        </div>
    </section>

    <div v-if="booking.open" class="booking-backdrop" @click.self="closeBooking">
        <section class="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title">
            <header class="booking-modal-header">
                <div>
                    <span class="subheading">Secure your flat</span>
                    <h2 id="booking-title" class="section-title mb-0">Flat Booking</h2>
                </div>
                <button type="button"
                        class="booking-close"
                        aria-label="Close booking form"
                        :disabled="booking.submitting"
                        @click="closeBooking">
                    &times;
                </button>
            </header>

            <div v-if="booking.loading" class="text-center py-5" aria-live="polite">
                <div class="spinner-border text-primary" role="status">
                    <span class="sr-only">Loading booking details...</span>
                </div>
                <p class="mt-3 mb-0">Loading booking details...</p>
            </div>

            <div v-else-if="booking.success" class="booking-modal-content">
                <div class="alert alert-success" role="status">
                    {{ booking.success.message }}
                </div>
                <h3 class="h5">Booking confirmed</h3>
                <dl class="booking-summary">
                    <dt>Project</dt>
                    <dd>{{ booking.success.project_name }}</dd>
                    <dt>Flat</dt>
                    <dd>{{ booking.success.building_name }} — {{ booking.success.floor_name }} — {{ booking.success.flat_number }}</dd>
                    <dt>Agreement</dt>
                    <dd>{{ booking.success.agreement_no }}</dd>
                    <dt>Total amount</dt>
                    <dd>{{ formatMoney(booking.success.total_amount) }} BDT</dd>
                    <dt>Installments generated</dt>
                    <dd>{{ booking.success.installment_count }}</dd>
                </dl>
                <p class="text-muted small">
                    Your booking and installment schedule are now recorded. The booking amount is recorded as the agreement down payment; no payment was collected online.
                </p>
                <button type="button" class="btn btn-primary" @click="closeBooking">Done</button>
            </div>

            <div v-else class="booking-modal-content">
                <div v-if="booking.errorMessage" class="alert alert-danger" role="alert">
                    {{ booking.errorMessage }}
                </div>

                <div v-if="booking.quote" class="booking-project-summary mb-4">
                    <strong>{{ booking.quote.project_name }}</strong>
                    <span>{{ booking.quote.building_name }} — {{ booking.quote.floor_name }} — Flat {{ booking.quote.flat_number }}</span>
                    <span>Total flat amount: {{ formatMoney(booking.quote.allocation.contribution_amount) }} BDT</span>
                    <span>Agreement date: {{ formatDate(booking.quote.agreement_date) }}</span>
                </div>

                <form v-if="booking.quote" @submit.prevent="submitBooking">
                    <h3 class="h5">Shareholder information</h3>
                    <div class="row">
                        <div class="col-md-6 form-group">
                            <label for="booking-name">Full name</label>
                            <input id="booking-name" v-model.trim="booking.form.name" class="form-control" maxlength="255" required>
                            <small v-if="bookingFieldError('name')" class="text-danger">{{ bookingFieldError('name') }}</small>
                        </div>
                        <div class="col-md-6 form-group">
                            <label for="booking-email">Email</label>
                            <input id="booking-email" :value="booking.quote.shareholder.email" class="form-control" type="email" readonly>
                        </div>
                        <div class="col-md-6 form-group">
                            <label for="booking-phone">Phone number</label>
                            <input id="booking-phone" v-model.trim="booking.form.phone" class="form-control" maxlength="255" required>
                            <small v-if="bookingFieldError('phone')" class="text-danger">{{ bookingFieldError('phone') }}</small>
                        </div>
                        <div class="col-md-6 form-group">
                            <label for="booking-nid">National ID / NID</label>
                            <input id="booking-nid" v-model.trim="booking.form.nid_number" class="form-control" maxlength="255">
                            <small v-if="bookingFieldError('nid_number')" class="text-danger">{{ bookingFieldError('nid_number') }}</small>
                        </div>
                        <div class="col-md-6 form-group">
                            <label for="booking-dob">Date of birth</label>
                            <input id="booking-dob" v-model="booking.form.date_of_birth" class="form-control" type="date">
                            <small v-if="bookingFieldError('date_of_birth')" class="text-danger">{{ bookingFieldError('date_of_birth') }}</small>
                        </div>
                        <div class="col-md-6 form-group">
                            <label for="booking-occupation">Occupation</label>
                            <input id="booking-occupation" v-model.trim="booking.form.occupation" class="form-control" maxlength="255">
                            <small v-if="bookingFieldError('occupation')" class="text-danger">{{ bookingFieldError('occupation') }}</small>
                        </div>
                        <div class="col-md-6 form-group">
                            <label for="booking-present-address">Present address</label>
                            <textarea id="booking-present-address" v-model.trim="booking.form.present_address" class="form-control" rows="2"></textarea>
                            <small v-if="bookingFieldError('present_address')" class="text-danger">{{ bookingFieldError('present_address') }}</small>
                        </div>
                        <div class="col-md-6 form-group">
                            <label for="booking-permanent-address">Permanent address</label>
                            <textarea id="booking-permanent-address" v-model.trim="booking.form.permanent_address" class="form-control" rows="2"></textarea>
                            <small v-if="bookingFieldError('permanent_address')" class="text-danger">{{ bookingFieldError('permanent_address') }}</small>
                        </div>
                    </div>

                    <h3 class="h5 mt-3">Agreement and payment terms</h3>
                    <div class="row">
                        <div class="col-md-6 form-group">
                            <label for="booking-amount">Booking amount / down payment (BDT)</label>
                            <input id="booking-amount"
                                   v-model="booking.form.down_payment"
                                   class="form-control"
                                   type="number"
                                   min="0"
                                   :max="booking.quote.allocation.contribution_amount"
                                   step="0.01"
                                   required>
                            <small v-if="bookingFieldError('down_payment')" class="text-danger">{{ bookingFieldError('down_payment') }}</small>
                        </div>
                        <div class="col-md-6 form-group">
                            <label for="booking-duration">Installment plan</label>
                            <select id="booking-duration" v-model="booking.form.payment_duration" class="form-control" required>
                                <option value="" disabled>Select duration</option>
                                <option v-for="duration in booking.quote.payment_durations" :key="duration" :value="duration">
                                    {{ duration }} months
                                </option>
                            </select>
                            <small v-if="bookingFieldError('payment_duration')" class="text-danger">{{ bookingFieldError('payment_duration') }}</small>
                        </div>
                    </div>

                    <div v-if="booking.quote.allocation.requires_confirmation" class="alert alert-warning">
                        <p class="mb-2">{{ booking.quote.allocation.confirmation_message }}</p>
                        <label class="mb-0">
                            <input v-model="booking.form.allocation_change_confirmed" type="checkbox">
                            I reviewed and accept the current allocation for this agreement.
                        </label>
                        <small v-if="bookingFieldError('allocation_change_confirmed')" class="text-danger d-block">
                            {{ bookingFieldError('allocation_change_confirmed') }}
                        </small>
                    </div>

                    <p class="text-muted small">
                        The booking amount is saved as the agreement down payment. It is not recorded as a received payment; payments are handled through the existing Admin Panel process.
                    </p>
                    <div class="d-flex justify-content-end">
                        <button type="button"
                                class="btn btn-outline-secondary mr-2"
                                :disabled="booking.submitting"
                                @click="closeBooking">Cancel</button>
                        <button type="submit" class="btn btn-primary" :disabled="booking.submitting">
                            {{ booking.submitting ? 'Confirming...' : 'Confirm Booking' }}
                        </button>
                    </div>
                </form>
            </div>
        </section>
    </div>

    <FooterComponent />
</template>

<script>
import api from '@/api'
import FooterComponent from '@/components/FooterComponent.vue'
import HeaderComponent from '@/components/HeaderComponent.vue'
import NavComponent from '@/components/NavComponent.vue'

function emptyBookingState() {
    return {
        open: false,
        flatId: null,
        loading: false,
        submitting: false,
        errorMessage: '',
        fieldErrors: {},
        quote: null,
        success: null,
        form: {
            name: '',
            phone: '',
            nid_number: '',
            date_of_birth: '',
            occupation: '',
            present_address: '',
            permanent_address: '',
            down_payment: '0.00',
            payment_duration: '',
            allocation_change_confirmed: false
        }
    }
}

export default {
    name: 'ProjectDetailsPage',

    components: {
        HeaderComponent,
        NavComponent,
        FooterComponent
    },

    data() {
        return {
            project: null,
            loading: true,
            notFound: false,
            errorMessage: '',
            activeProjectTab: 'specifications',
            imageFailed: false,
            requestNumber: 0,
            bookingRequestNumber: 0,
            booking: emptyBookingState()
        }
    },

    computed: {
        hasProjectSpecifications() {
            return ['building_plans', 'milestones', 'sites', 'gallery', 'facilities']
                .some(key => Array.isArray(this.project?.[key]) && this.project[key].length > 0)
        },
        projectImage() {
            return !this.imageFailed && this.project?.image_url
                ? this.project.image_url
                : '/assets/images/project-1.jpg'
        }
    },

    watch: {
        '$route.params.id'() {
            this.closeBooking(false)
            this.loadProject()
        },
        '$route.query.bookFlat'(flatId) {
            if (flatId && this.project) {
                this.resumeBooking(flatId)
            }
        }
    },

    mounted() {
        const loader = document.getElementById('ftco-loader')
        if (loader) {
            loader.classList.remove('show')
        }
        this.loadProject()
    },

    methods: {
        selectProjectTab(tab) {
            this.activeProjectTab = tab
        },

        handleProjectTabKeydown(event, currentTab) {
            const tabs = ['specifications', 'properties', 'documents']
            const currentIndex = tabs.indexOf(currentTab)
            let nextIndex = currentIndex

            if (event.key === 'ArrowRight') {
                nextIndex = (currentIndex + 1) % tabs.length
            } else if (event.key === 'ArrowLeft') {
                nextIndex = (currentIndex - 1 + tabs.length) % tabs.length
            } else if (event.key === 'Home') {
                nextIndex = 0
            } else if (event.key === 'End') {
                nextIndex = tabs.length - 1
            } else {
                return
            }

            event.preventDefault()
            this.activeProjectTab = tabs[nextIndex]
            this.$nextTick(() => this.$refs[`${tabs[nextIndex]}Tab`]?.focus())
        },

        async loadProject() {
            const projectId = this.$route.params.id
            const requestNumber = ++this.requestNumber
            this.activeProjectTab = 'specifications'
            this.loading = true
            this.notFound = false
            this.errorMessage = ''
            this.project = null
            this.imageFailed = false

            try {
                const response = await api.get(
                    `/public/projects/${encodeURIComponent(projectId)}`
                )

                if (requestNumber === this.requestNumber) {
                    this.project = response.data.data
                    if (this.$route.query.bookFlat) {
                        this.resumeBooking(this.$route.query.bookFlat)
                    }
                }
            } catch (error) {
                if (requestNumber !== this.requestNumber) {
                    return
                }

                if (error.response?.status === 404) {
                    this.notFound = true
                } else {
                    this.errorMessage = 'Unable to load this project. Please try again later.'
                }
            } finally {
                if (requestNumber === this.requestNumber) {
                    this.loading = false
                }
            }
        },

        useFallbackImage() {
            this.imageFailed = true
        },

        async openBooking(flat) {
            if (!this.hasAuthToken()) {
                this.redirectToLogin(flat.id)
                return
            }

            this.bookingRequestNumber += 1
            this.booking = {
                ...emptyBookingState(),
                open: true,
                flatId: flat.id,
                loading: true
            }
            const requestNumber = this.bookingRequestNumber

            try {
                const response = await api.get(`/shareholder/flats/${encodeURIComponent(flat.id)}/booking`)
                if (requestNumber !== this.bookingRequestNumber) {
                    return
                }

                const quote = response.data.data
                this.booking.quote = quote
                this.booking.form = {
                    ...this.booking.form,
                    ...quote.shareholder,
                    down_payment: '0.00'
                }
                this.clearBookingQuery()
            } catch (error) {
                if (requestNumber !== this.bookingRequestNumber) {
                    return
                }

                if (error.response?.status === 401) {
                    this.redirectToLogin(flat.id)
                    return
                }

                if (error.response?.status === 409) {
                    this.markFlatUnavailable(flat.id)
                }
                this.booking.errorMessage = this.apiErrorMessage(error, 'Unable to load booking details.')
                this.clearBookingQuery()
            } finally {
                if (requestNumber === this.bookingRequestNumber) {
                    this.booking.loading = false
                }
            }
        },

        resumeBooking(flatId) {
            const flat = this.project?.building_plans
                ?.flatMap(building => building.floors || [])
                .flatMap(floor => floor.flats || [])
                .find(item => String(item.id) === String(flatId))

            if (flat?.booking_available) {
                this.openBooking(flat)
            } else {
                this.clearBookingQuery()
            }
        },

        hasAuthToken() {
            return Boolean(localStorage.getItem('auth_token') || sessionStorage.getItem('auth_token'))
        },

        redirectToLogin(flatId) {
            const destination = this.$router.resolve({
                path: this.$route.path,
                query: { ...this.$route.query, bookFlat: String(flatId) }
            }).fullPath

            this.$router.push({ path: '/login', query: { redirect: destination } })
        },

        clearBookingQuery() {
            if (!this.$route.query.bookFlat) {
                return
            }

            const query = { ...this.$route.query }
            delete query.bookFlat
            this.$router.replace({ path: this.$route.path, query })
        },

        async submitBooking() {
            if (!this.booking.flatId || !this.booking.quote || this.booking.submitting) {
                return
            }

            this.booking.submitting = true
            this.booking.errorMessage = ''
            this.booking.fieldErrors = {}
            const requestNumber = this.bookingRequestNumber
            const flatId = this.booking.flatId

            try {
                const response = await api.post(
                    `/shareholder/flats/${encodeURIComponent(flatId)}/booking`,
                    this.booking.form
                )

                if (requestNumber !== this.bookingRequestNumber) {
                    return
                }

                this.booking.success = {
                    ...response.data.data,
                    message: response.data.message
                }
                this.markFlatUnavailable(flatId)
            } catch (error) {
                if (requestNumber !== this.bookingRequestNumber) {
                    return
                }

                if (error.response?.status === 401) {
                    this.redirectToLogin(flatId)
                    return
                }

                this.booking.fieldErrors = error.response?.data?.errors || {}
                this.booking.errorMessage = this.apiErrorMessage(error, 'Unable to confirm this booking.')
                if (this.booking.fieldErrors.flat_id) {
                    this.markFlatUnavailable(flatId)
                }
            } finally {
                if (requestNumber === this.bookingRequestNumber) {
                    this.booking.submitting = false
                }
            }
        },

        markFlatUnavailable(flatId) {
            for (const building of this.project?.building_plans || []) {
                for (const floor of building.floors || []) {
                    const flat = (floor.flats || []).find(item => item.id === flatId)
                    if (flat) {
                        flat.booking_available = false
                        return
                    }
                }
            }
        },

        closeBooking(clearQuery = true) {
            if (this.booking.submitting) {
                return
            }

            this.bookingRequestNumber += 1
            this.booking = emptyBookingState()
            if (clearQuery) {
                this.clearBookingQuery()
            }
        },

        bookingFieldError(field) {
            return this.booking.fieldErrors[field]?.[0] || ''
        },

        apiErrorMessage(error, fallback) {
            const errors = error.response?.data?.errors
            if (errors) {
                const firstError = Object.values(errors).flat()[0]
                if (firstError) {
                    return firstError
                }
            }

            return error.response?.data?.message || fallback
        },

        formatMoney(value) {
            return new Intl.NumberFormat('en-BD', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }).format(Number(value) || 0)
        },

        formatDate(value) {
            if (!value) {
                return ''
            }

            const [year, month, day] = value.split('-').map(Number)
            const date = new Date(year, month - 1, day)

            return date.toLocaleDateString('en', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
            })
        },

        statusBadgeClass(status) {
            const normalizedStatus = String(status).toLowerCase()

            if (normalizedStatus.includes('complete')) {
                return 'badge-success'
            }
            if (normalizedStatus.includes('active') || normalizedStatus.includes('progress')) {
                return 'badge-primary'
            }
            if (normalizedStatus.includes('hold') || normalizedStatus.includes('pending')) {
                return 'badge-warning'
            }
            if (normalizedStatus.includes('cancel')) {
                return 'badge-danger'
            }

            return 'badge-secondary'
        },

        hasValue(value) {
            if (value === null || value === undefined) {
                return false
            }
            if (typeof value !== 'string') {
                return true
            }

            const normalizedValue = value.trim().toLowerCase()

            return normalizedValue !== ''
                && !['n/a', 'na', 'not specified', 'not available', 'none', 'null', 'undefined', '-']
                    .includes(normalizedValue)
        },

        hasAnyValue(...values) {
            return values.some(value => this.hasValue(value))
        },

        roomsWithDetails(rooms) {
            return Array.isArray(rooms)
                ? rooms.filter(room => this.hasRoomDetails(room))
                : []
        },

        hasRoomDetails(room) {
            return this.hasAnyValue(
                room.name,
                room.area,
                room.length,
                room.width,
                room.flooring_type,
                room.ceiling_type,
                room.wall_finish,
                room.ac_provision,
                room.electrical_provision,
                room.plumbing_provision,
                room.ventilation_details,
                room.description
            ) || room.attached_bathroom === true
        },

        availabilityLabel(value) {
            if (value === true) {
                return 'Yes'
            }
            if (value === false) {
                return 'No'
            }

            return ''
        }
    }
}
</script>

<style scoped>
.booking-backdrop {
    position: fixed;
    z-index: 1050;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    background: rgba(16, 24, 32, 0.68);
}

.project-property-image {
    width: 100%;
    height: 220px;
    object-fit: cover;
}

.project-detail-tabs {
    display: flex;
    overflow-x: auto;
    border-bottom: 1px solid #e8ebef;
}

.project-detail-tab {
    flex: 1 0 190px;
    padding: 15px 20px;
    border: 0;
    border-bottom: 3px solid transparent;
    background: #f7f8fa;
    color: #555;
    font-weight: 600;
    text-align: center;
    white-space: nowrap;
}

.project-detail-tab:hover {
    color: #fd5f00;
}

.project-detail-tab[aria-selected="true"] {
    border-bottom-color: #fd5f00;
    background: #fff;
    color: #fd5f00;
}

.project-detail-tab:focus-visible,
.project-tab-panel:focus-visible {
    outline: 2px solid #fd5f00;
    outline-offset: 2px;
}

.project-tab-panel {
    min-height: 120px;
}

.project-floor-plan-icon {
    color: #c83d42;
    font-size: 24px;
}

.document-type {
    color: #7138e8;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
}

.project-floor-plan-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.booking-modal {
    width: 100%;
    max-width: 800px;
    max-height: calc(100vh - 40px);
    overflow-y: auto;
    border-radius: 8px;
    background: #fff;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.24);
}

.booking-modal-header {
    position: sticky;
    top: 0;
    z-index: 1;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 26px;
    border-bottom: 1px solid #e9ecef;
    background: #fff;
}

.booking-modal-content {
    padding: 24px 26px;
}

.booking-close {
    border: 0;
    background: transparent;
    color: #555;
    font-size: 30px;
    line-height: 1;
}

.booking-project-summary {
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 14px 16px;
    border-left: 3px solid #fd5f00;
    background: #f6f7f8;
}

.booking-summary {
    display: grid;
    grid-template-columns: minmax(130px, 1fr) 2fr;
    gap: 8px 16px;
}

.booking-summary dt {
    color: #6c757d;
    font-weight: 500;
}

.booking-summary dd {
    margin: 0;
    font-weight: 600;
}

.project-hero {
    min-height: 360px;
    overflow: hidden;
    border: 0;
    border-radius: 6px;
}

@media (max-width: 575px) {
    .booking-backdrop {
        padding: 8px;
    }

    .booking-modal {
        max-height: calc(100vh - 16px);
    }

    .booking-modal-header,
    .booking-modal-content {
        padding: 18px;
    }

    .booking-summary {
        grid-template-columns: 1fr;
        gap: 2px;
    }

    .booking-summary dd {
        margin-bottom: 8px;
    }
}

.project-hero-image,
.project-hero-image img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
}

.project-hero-image img {
    object-fit: cover;
}

.project-hero-overlay {
    position: relative;
    display: flex;
    align-items: flex-end;
    min-height: 360px;
    padding: 36px;
    background: linear-gradient(0deg, rgba(20, 25, 30, 0.82), rgba(20, 25, 30, 0.05));
}

.project-hero-content {
    color: #fff;
}

.project-hero-content h1 {
    margin-bottom: 8px;
    color: #fff;
    font-weight: 700;
}

.project-status-badge {
    padding: 7px 11px;
    background: #fc5e28;
    color: #fff;
    font-size: 12px;
}

.project-code,
.project-location {
    color: rgba(255, 255, 255, 0.9);
}

.project-code {
    margin-bottom: 8px;
    font-weight: 600;
}

.project-details-card {
    border: 0;
    border-radius: 5px;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.07);
}

.subheading {
    display: inline-block;
    margin-bottom: 8px;
    color: #fc5e28;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
}

.section-title {
    margin-bottom: 18px;
    color: #222;
    font-size: 24px;
    font-weight: 700;
}

.project-description {
    color: #666;
    line-height: 1.8;
    white-space: pre-line;
}

.fact-label {
    display: block;
    margin-bottom: 4px;
    color: #888;
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
}

.project-facts p {
    margin-bottom: 0;
    color: #333;
}

.project-progress-value {
    color: #fc5e28;
    font-size: 25px;
}

.project-progress-bar,
.milestone-progress .progress {
    height: 8px;
    background: #eee;
}

.project-progress-bar .progress-bar,
.milestone-progress .progress-bar {
    background: #fc5e28;
}

.site-title {
    color: #222;
    font-size: 18px;
    font-weight: 700;
}

.project-gallery-image {
    width: 100%;
    height: 220px;
    border-radius: 5px;
    object-fit: cover;
}

.project-facilities {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 10px 24px;
    margin: 0;
    padding-left: 20px;
}

.project-message-card {
    border: 0;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.07);
}

.project-message-icon {
    display: block;
    color: #fc5e28;
    font-size: 42px;
}

@media (max-width: 575.98px) {
    .project-hero,
    .project-hero-overlay {
        min-height: 290px;
    }

    .project-hero-overlay {
        padding: 24px;
    }

    .project-hero-content h1 {
        font-size: 28px;
    }
}
</style>
