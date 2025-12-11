class WebGLSnow {
    constructor() {
        this.container = document.getElementById("snow-container"), this.config = {
            density: 1200,
            speed: 6,
            sizeMin: 3,
            sizeMax: 15,
            wind: 1.2,
            elapsedTime: 0
        }, this.flakesData = [], this.specialFlakesData = [], this.updateTimeout = null, this.lastUpdateTime = 0, this.initThreeJS(), this.initControls(), this.animate(), window.addEventListener("resize", (() => this.onWindowResize()))
    }
    initThreeJS() {
        this.scene = new THREE.Scene;
        const e = window.innerWidth,
            t = window.innerHeight;
        this.camera = new THREE.OrthographicCamera(-e / 2, e / 2, t / 2, -t / 2, .1, 1e3), this.camera.position.z = 100, this.renderer = new THREE.WebGLRenderer({
            alpha: !0,
            antialias: !0,
            powerPreference: "high-performance"
        }), this.renderer.setSize(e, t), this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)), this.container.appendChild(this.renderer.domElement), this.createSnowflakes(), this.createSpecialSnowflakes()
    }
    createSnowflakes() {
        const e = this.config.density;
        this.flakesData = [];
        const t = new Float32Array(3 * e),
            i = new Float32Array(e);
        for (let n = 0; n < e; n++) {
            const e = (Math.random() - .5) * window.innerWidth,
                s = window.innerHeight / 2 + Math.random() * window.innerHeight * 2;
            t[3 * n] = e, t[3 * n + 1] = s, t[3 * n + 2] = 0;
            const a = Math.round(this.config.sizeMin + Math.random() * (this.config.sizeMax - this.config.sizeMin));
            this.flakesData.push({
                x: e,
                y: s,
                fallSpeed: 2 + 3 * Math.random(),
                driftSpeed: .8 * (Math.random() - .5),
                baseSize: a,
                currentSize: a,
                opacity: .8 + .2 * Math.random(),
                timeOffset: 100 * Math.random(),
                swayPhase: Math.random() * Math.PI * 2,
                sizePhase: Math.random() * Math.PI * 2,
                sizeSpeed: 1 + 2 * Math.random(),
                sizeAmplitude: .4 + .5 * Math.random()
            }), i[n] = a
        }
        const n = new THREE.BufferGeometry;
        n.setAttribute("position", new THREE.BufferAttribute(t, 3)), n.setAttribute("size", new THREE.BufferAttribute(i, 1));
        const s = new THREE.ShaderMaterial({
            vertexShader: "\n                    attribute float size;\n                    \n                    void main() {\n                        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);\n                        gl_PointSize = size;\n                        gl_Position = projectionMatrix * mvPosition;\n                    }\n                ",
            fragmentShader: "\n                    void main() {\n                        vec2 uv = gl_PointCoord - 0.5;\n                        float dist = length(uv);\n                        \n                        if (dist > 0.5) {\n                            discard;\n                        }\n                        \n                        float alpha = 1.0 - smoothstep(0.45, 0.5, dist);\n                        float light = 0.8 + 0.2 * (1.0 - dist * 2.0);\n                        vec3 color = vec3(light, light, light);\n                        \n                        gl_FragColor = vec4(color, alpha * 0.95);\n                    }\n                ",
            transparent: !0,
            blending: THREE.NormalBlending,
            depthWrite: !1,
            uniforms: {}
        });
        this.snowflakes = new THREE.Points(n, s), this.scene.add(this.snowflakes)
    }
    createSpecialSnowflakes() {
        const e = Math.floor(.15 * this.config.density);
        this.specialFlakesData = [];
        const t = new Float32Array(3 * e),
            i = new Float32Array(e);
        for (let n = 0; n < e; n++) {
            const e = (Math.random() - .5) * window.innerWidth,
                s = window.innerHeight / 2 + Math.random() * window.innerHeight * 2;
            t[3 * n] = e, t[3 * n + 1] = s, t[3 * n + 2] = 0;
            const a = Math.round(1.5 * (this.config.sizeMin + Math.random() * (this.config.sizeMax - this.config.sizeMin)));
            this.specialFlakesData.push({
                x: e,
                y: s,
                fallSpeed: 1.5 + 2.5 * Math.random(),
                driftSpeed: 1.2 * (Math.random() - .5),
                baseSize: a,
                currentSize: a,
                opacity: .9 + .1 * Math.random(),
                timeOffset: 100 * Math.random(),
                swayPhase: Math.random() * Math.PI * 2,
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: .05 * (Math.random() - .5),
                sizePhase: Math.random() * Math.PI * 2,
                sizeSpeed: 1.5 + 2.5 * Math.random(),
                sizeAmplitude: .6 + .8 * Math.random()
            }), i[n] = a
        }
        const n = new THREE.BufferGeometry;
        n.setAttribute("position", new THREE.BufferAttribute(t, 3)), n.setAttribute("size", new THREE.BufferAttribute(i, 1));
        const s = new THREE.ShaderMaterial({
            vertexShader: "\n                    attribute float size;\n                    \n                    void main() {\n                        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);\n                        gl_PointSize = size;\n                        gl_Position = projectionMatrix * mvPosition;\n                    }\n                ",
            fragmentShader: "\n                    void main() {\n                        vec2 uv = gl_PointCoord - 0.5;\n                        float dist = length(uv);\n                        \n                        if (dist > 0.5) {\n                            discard;\n                        }\n                        \n                        float alpha = 1.0 - smoothstep(0.4, 0.5, dist);\n                        float glow = 0.7 + 0.3 * cos(dist * 6.283);\n                        float light = 0.9 + 0.1 * (1.0 - dist * 2.0);\n                        \n                        vec3 color = vec3(0.95 * light, 0.97 * light, 1.0 * light);\n                        \n                        gl_FragColor = vec4(color, alpha * glow * 0.98);\n                    }\n                ",
            transparent: !0,
            blending: THREE.AdditiveBlending,
            depthWrite: !1,
            uniforms: {}
        });
        this.specialSnowflakes = new THREE.Points(n, s), this.scene.add(this.specialSnowflakes)
    }
    updateFlakesAnimation() {
        if (!this.snowflakes || !this.specialSnowflakes) return;
        const e = this.config.elapsedTime,
            t = .15 * this.config.speed,
            i = 3 * this.config.wind,
            n = this.snowflakes.geometry.attributes.position.array,
            s = this.snowflakes.geometry.attributes.size.array;
        for (let a = 0; a < this.flakesData.length; a++) {
            const o = this.flakesData[a];
            o.y -= o.fallSpeed * t;
            const d = .4 * Math.sin(.8 * e + o.swayPhase);
            o.x += (o.driftSpeed + d) * i;
            const r = Math.sin(e * o.sizeSpeed + o.sizePhase) * o.sizeAmplitude;
            o.currentSize = Math.max(1, o.baseSize * (1 + r)), o.y < -window.innerHeight / 2 - 100 && (o.y = window.innerHeight / 2 + 100 + 200 * Math.random(), o.x = (Math.random() - .5) * window.innerWidth), o.x > window.innerWidth / 2 + 100 ? o.x = -window.innerWidth / 2 - 100 : o.x < -window.innerWidth / 2 - 100 && (o.x = window.innerWidth / 2 + 100), n[3 * a] = o.x, n[3 * a + 1] = o.y, n[3 * a + 2] = 0, s[a] = o.currentSize
        }
        this.snowflakes.geometry.attributes.position.needsUpdate = !0, this.snowflakes.geometry.attributes.size.needsUpdate = !0;
        const a = this.specialSnowflakes.geometry.attributes.position.array,
            o = this.specialSnowflakes.geometry.attributes.size.array;
        for (let n = 0; n < this.specialFlakesData.length; n++) {
            const s = this.specialFlakesData[n];
            s.y -= s.fallSpeed * t * .9, s.rotation += s.rotationSpeed;
            const d = .8 * Math.sin(1.2 * e + s.swayPhase),
                r = .6 * Math.sin(1.8 * e + s.timeOffset);
            s.x += (s.driftSpeed + d) * i * 1.5 + r, s.y += .4 * Math.sin(2.4 * e + s.timeOffset);
            const l = Math.sin(e * s.sizeSpeed + s.sizePhase) * s.sizeAmplitude;
            s.currentSize = Math.max(1, s.baseSize * (.7 + .6 * l)), s.y < -window.innerHeight / 2 - 100 && (s.y = window.innerHeight / 2 + 100 + 300 * Math.random(), s.x = (Math.random() - .5) * window.innerWidth), s.x > window.innerWidth / 2 + 150 ? s.x = -window.innerWidth / 2 - 150 : s.x < -window.innerWidth / 2 - 150 && (s.x = window.innerWidth / 2 + 150), a[3 * n] = s.x, a[3 * n + 1] = s.y, a[3 * n + 2] = 0, o[n] = s.currentSize
        }
        this.specialSnowflakes.geometry.attributes.position.needsUpdate = !0, this.specialSnowflakes.geometry.attributes.size.needsUpdate = !0
    }
    updateSnowflakes() {
        this.snowflakes && (this.scene.remove(this.snowflakes), this.snowflakes.geometry.dispose(), this.snowflakes.material.dispose()), this.specialSnowflakes && (this.scene.remove(this.specialSnowflakes), this.specialSnowflakes.geometry.dispose(), this.specialSnowflakes.material.dispose()), this.createSnowflakes(), this.createSpecialSnowflakes()
    }
    updateConfigFromSliders() {
        const e = document.getElementById("snow-density"),
            t = document.getElementById("snow-speed"),
            i = document.getElementById("snow-size-min"),
            n = document.getElementById("snow-size-max"),
            s = parseInt(e.value),
            a = parseInt(t.value),
            o = parseInt(i.value),
            d = parseInt(n.value);
        s !== this.config.density || o !== this.config.sizeMin || d !== this.config.sizeMax ? (this.config.density = s, this.config.speed = a, this.config.sizeMin = o, this.config.sizeMax = d, this.updateSnowflakes()) : a !== this.config.speed && (this.config.speed = a)
    }
    animate() {
        requestAnimationFrame((() => this.animate())), this.config.elapsedTime += .016, this.updateFlakesAnimation(), this.renderer.render(this.scene, this.camera)
    }
    onWindowResize() {
        const e = window.innerWidth,
            t = window.innerHeight;
        this.camera.left = -e / 2, this.camera.right = e / 2, this.camera.top = t / 2, this.camera.bottom = -t / 2, this.camera.updateProjectionMatrix(), this.renderer.setSize(e, t), this.flakesData.forEach((t => {
            t.x > e / 2 + 100 && (t.x = e / 2), t.x < -e / 2 - 100 && (t.x = -e / 2)
        })), this.specialFlakesData.forEach((t => {
            t.x > e / 2 + 150 && (t.x = e / 2), t.x < -e / 2 - 150 && (t.x = -e / 2)
        }))
    }
    initControls() {
        const e = document.getElementById("snow-density"),
            t = document.getElementById("snow-speed"),
            i = document.getElementById("snow-size-min"),
            n = document.getElementById("snow-size-max"),
            s = document.getElementById("reset-btn"),
            a = document.getElementById("fullscreen-btn");
        e.value = this.config.density, t.value = this.config.speed, i.value = this.config.sizeMin, n.value = this.config.sizeMax, document.getElementById("density-value").textContent = e.value, document.getElementById("speed-value").textContent = t.value, document.getElementById("size-min-value").textContent = i.value, document.getElementById("size-max-value").textContent = n.value;
        const o = e => {
                e.classList.add("changing"), setTimeout((() => {
                    e.classList.remove("changing")
                }), 300)
            },
            d = () => {
                this.updateTimeout && clearTimeout(this.updateTimeout), this.updateTimeout = setTimeout((() => {
                    this.updateConfigFromSliders()
                }), 150)
            };
        e.addEventListener("input", (e => {
            const t = document.getElementById("density-value");
            t.textContent = e.target.value, o(t), d()
        })), t.addEventListener("input", (e => {
            const t = document.getElementById("speed-value");
            t.textContent = e.target.value, o(t), d()
        })), i.addEventListener("input", (e => {
            const t = document.getElementById("size-min-value");
            t.textContent = e.target.value, o(t), d()
        })), n.addEventListener("input", (e => {
            const t = document.getElementById("size-max-value");
            t.textContent = e.target.value, o(t), d()
        })), e.addEventListener("change", (() => {
            this.updateTimeout && clearTimeout(this.updateTimeout), this.updateConfigFromSliders()
        })), t.addEventListener("change", (() => {
            this.updateTimeout && clearTimeout(this.updateTimeout), this.updateConfigFromSliders()
        })), i.addEventListener("change", (() => {
            this.updateTimeout && clearTimeout(this.updateTimeout), this.updateConfigFromSliders()
        })), n.addEventListener("change", (() => {
            this.updateTimeout && clearTimeout(this.updateTimeout), this.updateConfigFromSliders()
        })), s.addEventListener("click", (() => {
            this.config = {
                density: 1200,
                speed: 6,
                sizeMin: 3,
                sizeMax: 15,
                wind: 1.2,
                elapsedTime: this.config.elapsedTime
            }, e.value = this.config.density, t.value = this.config.speed, i.value = this.config.sizeMin, n.value = this.config.sizeMax, document.getElementById("density-value").textContent = this.config.density, document.getElementById("speed-value").textContent = this.config.speed, document.getElementById("size-min-value").textContent = this.config.sizeMin, document.getElementById("size-max-value").textContent = this.config.sizeMax, ["density-value", "speed-value", "size-min-value", "size-max-value"].forEach((e => {
                const t = document.getElementById(e);
                t.classList.add("changing"), setTimeout((() => t.classList.remove("changing")), 600)
            })), this.updateSnowflakes(), showNotification("Paramètres réinitialisés")
        })), a.addEventListener("click", (() => {
            document.fullscreenElement ? document.exitFullscreen && (document.exitFullscreen(), a.innerHTML = '<i class="fas fa-expand"></i>', a.title = "Plein écran") : (document.documentElement.requestFullscreen().catch((e => {
                console.log(`Erreur plein écran: ${e.message}`)
            })), a.innerHTML = '<i class="fas fa-compress"></i>', a.title = "Quitter le plein écran")
        })), document.addEventListener("fullscreenchange", (() => {
            document.fullscreenElement || (a.innerHTML = '<i class="fas fa-expand"></i>', a.title = "Plein écran")
        }))
    }
}

function showNotification(e) {
    const t = document.querySelector(".notification");
    t && t.remove();
    const i = document.createElement("div");
    i.className = "notification", i.textContent = e, i.style.cssText = "\n                position: fixed;\n                top: 50%;\n                left: 50%;\n                transform: translate(-50%, -50%) scale(0.8);\n                background: rgba(10, 25, 45, 0.95);\n                color: #8ac7ff;\n                padding: 10px 20px;\n                border-radius: 8px;\n                z-index: 1000;\n                font-size: 13px;\n                opacity: 0;\n                transition: all 0.3s;\n                pointer-events: none;\n                backdrop-filter: blur(12px);\n                border: 1px solid rgba(120, 170, 255, 0.2);\n                white-space: nowrap;\n            ", document.body.appendChild(i), setTimeout((() => {
        i.style.opacity = "1", i.style.transform = "translate(-50%, -50%) scale(1)"
    }), 10), setTimeout((() => {
        i.style.opacity = "0", i.style.transform = "translate(-50%, -50%) scale(0.8)", setTimeout((() => {
            i.parentNode && i.remove()
        }), 300)
    }), 1500)
}
window.addEventListener("load", (() => {
    new WebGLSnow, setTimeout((() => {
        showNotification("Contrôles dynamiques activés - Modifiez en direct!")
    }), 500)
}));