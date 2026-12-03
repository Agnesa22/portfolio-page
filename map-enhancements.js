(() => {

    // =========================================
    // INTERACTIVE MAP
    // Leaflet + OpenStreetMap
    // =========================================
    //
    // Features:
    // - Leaflet Third-Party Integration
    // - OpenStreetMap Tiles
    // - Interaktive Karte
    // - eigener Location Marker
    // - Popup
    // - Zoom / Drag / Keyboard
    // - Reset-Funktion
    // - Responsive Darstellung
    // - Fehlerbehandlung
    //
    // Die Karte zeigt bewusst nur Bern als Stadt
    // und keine private Adresse.
    // =========================================


    // =========================================
    // CONFIGURATION
    // =========================================

    const MAP_CONFIG = {

        latitude:
            46.9480,

        longitude:
            7.4474,

        zoom:
            13,

        locationName:
            "Bern",

        country:
            "Switzerland",

        tileUrl:
            "https://tile.openstreetmap.org/{z}/{x}/{y}.png"

    };



    // =========================================
    // STYLES
    // =========================================

    function injectMapStyles() {

        if (
            document.querySelector(
                "#map-enhancement-styles"
            )
        ) {
            return;
        }


        const style =
            document.createElement(
                "style"
            );


        style.id =
            "map-enhancement-styles";


        style.textContent =
            `

            /* =====================================
               CONTACT MAP
            ===================================== */

            .contact-map-section {
                margin-top: 65px;

                padding-top: 38px;

                border-top:
                    1px solid
                    rgba(244, 237, 229, 0.24);
            }


            .contact-map-header {
                margin-bottom: 22px;

                display: flex;

                align-items: flex-end;

                justify-content: space-between;

                gap: 30px;
            }


            .contact-map-heading {
                max-width: 620px;
            }


            .contact-map-label {
                margin-bottom: 10px;

                font-size: 9px;

                font-weight: 700;

                letter-spacing: 1.2px;

                text-transform: uppercase;

                color:
                    var(--burgundy-soft);
            }


            .contact-map-heading h3 {
                margin: 0;

                font-family:
                    Georgia,
                    "Times New Roman",
                    serif;

                font-size:
                    clamp(
                        30px,
                        4vw,
                        50px
                    );

                font-weight: 400;

                line-height: 1;

                color:
                    var(--cream-light);
            }


            .contact-map-heading h3 span {
                color:
                    var(--burgundy-soft);
            }


            .contact-map-description {
                max-width: 420px;

                margin-top: 14px;

                font-size: 13px;

                line-height: 1.65;

                color:
                    rgba(
                        244,
                        237,
                        229,
                        0.72
                    );
            }


            /* =====================================
               RESET BUTTON
            ===================================== */

            .map-reset-button {
                flex-shrink: 0;

                padding:
                    10px 15px;

                border:
                    1px solid
                    rgba(
                        244,
                        237,
                        229,
                        0.3
                    );

                border-radius: 100px;

                background:
                    transparent;

                color:
                    var(--cream-light);

                font-size: 9px;

                font-weight: 700;

                letter-spacing: 0.7px;

                text-transform: uppercase;

                cursor: pointer;

                transition:
                    background-color 0.25s ease,
                    color 0.25s ease,
                    border-color 0.25s ease,
                    transform 0.25s ease;
            }


            .map-reset-button:hover {
                border-color:
                    var(--cream-light);

                background:
                    var(--cream-light);

                color:
                    var(--burgundy-dark);

                transform:
                    translateY(-2px);
            }


            .map-reset-button:focus-visible {
                outline:
                    2px solid
                    var(--cream-light);

                outline-offset:
                    4px;
            }


            /* =====================================
               MAP FRAME
            ===================================== */

            .contact-map-frame {
                position: relative;

                overflow: hidden;

                border:
                    1px solid
                    rgba(
                        244,
                        237,
                        229,
                        0.28
                    );

                background:
                    var(--cream);
            }


            #contact-map {
                width: 100%;

                height:
                    clamp(
                        330px,
                        42vw,
                        480px
                    );

                background:
                    var(--cream-dark);
            }


            #contact-map:focus {
                outline:
                    3px solid
                    var(--burgundy-soft);

                outline-offset:
                    -3px;
            }


            /* =====================================
               MAP META
            ===================================== */

            .contact-map-meta {
                min-height: 58px;

                padding:
                    15px 18px;

                display: flex;

                align-items: center;

                justify-content: space-between;

                gap: 20px;

                border-top:
                    1px solid
                    rgba(
                        122,
                        31,
                        43,
                        0.16
                    );

                background:
                    var(--cream-light);

                color:
                    var(--text);
            }


            .contact-map-location {
                display: flex;

                align-items: center;

                gap: 10px;

                font-size: 10px;

                font-weight: 700;

                letter-spacing: 0.7px;

                text-transform: uppercase;
            }


            .contact-map-dot {
                width: 8px;
                height: 8px;

                border-radius: 50%;

                background:
                    var(--burgundy);
            }


            .contact-map-tech {
                font-size: 8px;

                font-weight: 700;

                letter-spacing: 0.6px;

                text-transform: uppercase;

                color:
                    var(--text-soft);
            }


            .contact-map-tech strong {
                color:
                    var(--burgundy);
            }


            /* =====================================
               LEAFLET DESIGN OVERRIDES
            ===================================== */

            .contact-map-frame
            .leaflet-control-zoom {
                border: 0;

                box-shadow:
                    0 8px 30px
                    rgba(
                        45,
                        36,
                        34,
                        0.16
                    );
            }


            .contact-map-frame
            .leaflet-control-zoom a {
                border-color:
                    var(--line);

                background:
                    var(--cream-light);

                color:
                    var(--burgundy);

                font-family:
                    Arial,
                    sans-serif;
            }


            .contact-map-frame
            .leaflet-control-zoom a:hover {
                background:
                    var(--cream);
            }


            .contact-map-frame
            .leaflet-popup-content-wrapper {
                border-radius: 0;

                background:
                    var(--cream-light);

                color:
                    var(--text);

                box-shadow:
                    0 12px 40px
                    rgba(
                        45,
                        36,
                        34,
                        0.18
                    );
            }


            .contact-map-frame
            .leaflet-popup-content {
                margin:
                    15px 18px;

                font-family:
                    Arial,
                    sans-serif;

                font-size: 12px;

                line-height: 1.5;
            }


            .contact-map-frame
            .leaflet-popup-content strong {
                display: block;

                margin-bottom: 2px;

                font-family:
                    Georgia,
                    "Times New Roman",
                    serif;

                font-size: 18px;

                font-weight: 400;

                color:
                    var(--burgundy);
            }


            .contact-map-frame
            .leaflet-popup-tip {
                background:
                    var(--cream-light);
            }


            .contact-map-frame
            .leaflet-control-attribution {
                background:
                    rgba(
                        251,
                        247,
                        242,
                        0.92
                    );

                color:
                    var(--text-soft);

                font-size: 8px;
            }


            .contact-map-frame
            .leaflet-control-attribution a {
                color:
                    var(--burgundy);
            }


            /* =====================================
               ERROR STATE
            ===================================== */

            .map-error-state {
                min-height: 320px;

                padding: 40px;

                display: flex;

                flex-direction: column;

                align-items: center;

                justify-content: center;

                gap: 10px;

                text-align: center;

                background:
                    var(--cream);

                color:
                    var(--text);
            }


            .map-error-state strong {
                font-family:
                    Georgia,
                    "Times New Roman",
                    serif;

                font-size: 24px;

                font-weight: 400;

                color:
                    var(--burgundy);
            }


            .map-error-state p {
                max-width: 400px;

                font-size: 12px;

                line-height: 1.6;

                color:
                    var(--text-soft);
            }


            /* =====================================
               TABLET / MOBILE
            ===================================== */

            @media (
                max-width: 768px
            ) {

                .contact-map-section {
                    margin-top: 50px;

                    padding-top: 30px;
                }


                .contact-map-header {
                    align-items:
                        flex-start;

                    flex-direction:
                        column;
                }


                .map-reset-button {
                    align-self:
                        flex-start;
                }


                #contact-map {
                    height: 360px;
                }


                .contact-map-meta {
                    align-items:
                        flex-start;

                    flex-direction:
                        column;

                    gap: 8px;
                }

            }


            @media (
                max-width: 480px
            ) {

                #contact-map {
                    height: 310px;
                }


                .contact-map-heading h3 {
                    font-size: 34px;
                }

            }


            /* =====================================
               REDUCED MOTION
            ===================================== */

            @media (
                prefers-reduced-motion: reduce
            ) {

                .map-reset-button {
                    transition: none;
                }

            }

            `;


        document.head.appendChild(
            style
        );

    }



    // =========================================
    // CREATE MAP SECTION
    // =========================================

    function createMapSection() {

        const contactInner =
            document.querySelector(
                "#contact .contact-inner"
            );


        const contactDirect =
            document.querySelector(
                "#contact .contact-direct"
            );


        if (
            !contactInner
        ) {
            return null;
        }


        if (
            document.querySelector(
                "#contact-map-section"
            )
        ) {

            return document.querySelector(
                "#contact-map"
            );

        }


        const section =
            document.createElement(
                "div"
            );


        section.id =
            "contact-map-section";


        section.className =
            "contact-map-section";


        section.innerHTML =
            `

            <div class="contact-map-header">

                <div class="contact-map-heading">

                    <p class="contact-map-label">
                        Location / OpenStreetMap
                    </p>


                    <h3>
                        Bern,

                        <span>
                            Switzerland.
                        </span>
                    </h3>


                    <p class="contact-map-description">
                        Interaktive Kartenansicht mit
                        Leaflet und OpenStreetMap.
                        Der dargestellte Punkt zeigt
                        Bern als Standortregion und
                        keine private Adresse.
                    </p>

                </div>


                <button
                    type="button"
                    class="map-reset-button"
                    id="map-reset-button"
                    data-cursor="RESET"
                    aria-label="Karte wieder auf Bern zentrieren"
                >
                    Karte zentrieren
                </button>

            </div>


            <div class="contact-map-frame">

                <div
                    id="contact-map"
                    role="region"
                    aria-label="Interaktive Karte von Bern, Schweiz"
                    tabindex="0"
                ></div>


                <div class="contact-map-meta">

                    <div class="contact-map-location">

                        <span
                            class="contact-map-dot"
                            aria-hidden="true"
                        ></span>

                        <span>
                            Bern · Switzerland
                        </span>

                    </div>


                    <span class="contact-map-tech">
                        Powered by
                        <strong>
                            Leaflet
                        </strong>
                        + OpenStreetMap
                    </span>

                </div>

            </div>

            `;


        if (
            contactDirect
        ) {

            contactInner.insertBefore(
                section,
                contactDirect
            );

        } else {

            contactInner.appendChild(
                section
            );

        }


        return document.querySelector(
            "#contact-map"
        );

    }



    // =========================================
    // ERROR STATE
    // =========================================

    function showMapError() {

        const mapElement =
            document.querySelector(
                "#contact-map"
            );


        if (
            !mapElement
        ) {
            return;
        }


        mapElement.removeAttribute(
            "tabindex"
        );


        mapElement.innerHTML =
            `

            <div class="map-error-state">

                <strong>
                    Karte nicht verfügbar
                </strong>

                <p>
                    Die interaktive Karte konnte
                    momentan nicht geladen werden.
                    Die Portfolio-Seite kann
                    weiterhin vollständig verwendet
                    werden.
                </p>

            </div>

            `;

    }



    // =========================================
    // INITIALISE LEAFLET
    // =========================================

    function initialiseLeafletMap() {

        const mapElement =
            createMapSection();


        if (
            !mapElement
        ) {
            return;
        }


        if (
            typeof window.L ===
            "undefined"
        ) {

            console.warn(
                "Leaflet library is not available."
            );


            showMapError();

            return;
        }


        try {

            const coordinates = [

                MAP_CONFIG.latitude,

                MAP_CONFIG.longitude

            ];


            // =====================================
            // CREATE MAP
            // =====================================

            const map =
                window.L.map(
                    mapElement,
                    {
                        center:
                            coordinates,

                        zoom:
                            MAP_CONFIG.zoom,

                        scrollWheelZoom:
                            false,

                        zoomControl:
                            true,

                        keyboard:
                            true,

                        attributionControl:
                            true
                    }
                );


            // =====================================
            // OPENSTREETMAP TILE LAYER
            // =====================================

            window.L
                .tileLayer(
                    MAP_CONFIG.tileUrl,
                    {
                        maxZoom:
                            19,

                        attribution:
                            '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>'
                    }
                )
                .addTo(
                    map
                );


            // =====================================
            // LOCATION MARKER
            // =====================================

            const marker =
                window.L
                    .circleMarker(
                        coordinates,
                        {
                            radius:
                                10,

                            color:
                                "#7a1f2b",

                            weight:
                                3,

                            fillColor:
                                "#7a1f2b",

                            fillOpacity:
                                0.75
                        }
                    )
                    .addTo(
                        map
                    );


            marker.bindPopup(
                `
                    <strong>
                        ${MAP_CONFIG.locationName}
                    </strong>

                    ${MAP_CONFIG.country}<br>

                    Portfolio location region
                `
            );


            marker.openPopup();


            // =====================================
            // RESET BUTTON
            // =====================================

            const resetButton =
                document.querySelector(
                    "#map-reset-button"
                );


            if (
                resetButton
            ) {

                resetButton.addEventListener(
                    "click",
                    () => {

                        const reduceMotion =
                            window.matchMedia(
                                "(prefers-reduced-motion: reduce)"
                            ).matches;


                        if (
                            reduceMotion
                        ) {

                            map.setView(
                                coordinates,
                                MAP_CONFIG.zoom
                            );

                        } else {

                            map.flyTo(
                                coordinates,
                                MAP_CONFIG.zoom,
                                {
                                    duration:
                                        0.8
                                }
                            );

                        }


                        marker.openPopup();

                    }
                );

            }


            // =====================================
            // RESIZE HANDLING
            // =====================================

            window.setTimeout(
                () => {

                    map.invalidateSize();

                },
                250
            );


            window.addEventListener(
                "resize",
                () => {

                    map.invalidateSize({
                        pan:
                            false
                    });

                }
            );


        } catch (
            error
        ) {

            console.error(
                "Map initialisation failed:",
                error
            );


            showMapError();

        }

    }



    // =========================================
    // INITIALISATION
    // =========================================

    function initialiseMapEnhancements() {

        injectMapStyles();

        initialiseLeafletMap();

    }


    if (
        document.readyState ===
        "loading"
    ) {

        document.addEventListener(
            "DOMContentLoaded",
            initialiseMapEnhancements,
            {
                once:
                    true
            }
        );

    } else {

        initialiseMapEnhancements();

    }

})();
