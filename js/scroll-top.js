function injectScrollTopStyles() {
    if (document.getElementById("izone-scroll-top-style")) return;

    const style = document.createElement("style");
    style.id = "izone-scroll-top-style";
    style.textContent = `
        @keyframes izonePulseRing {
            0% {
                box-shadow: 0 10px 26px rgba(0, 102, 204, 0.28), 0 0 0 0 rgba(0, 102, 204, 0.35);
            }
            70% {
                box-shadow: 0 10px 26px rgba(0, 102, 204, 0.28), 0 0 0 12px rgba(0, 102, 204, 0);
            }
            100% {
                box-shadow: 0 10px 26px rgba(0, 102, 204, 0.28), 0 0 0 0 rgba(0, 102, 204, 0);
            }
        }

        .izone-scroll-top-btn {
            position: fixed;
            right: 24px;
            bottom: 26px;
            z-index: 1050;
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 11px 18px;
            border: 1px solid rgba(255, 255, 255, 0.28);
            border-radius: 999px;
            background: linear-gradient(135deg, #1D1D1F 0%, #0066CC 100%);
            color: #FFFFFF;
            font-family: inherit;
            font-size: 0.86rem;
            font-weight: 700;
            letter-spacing: -0.01em;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transform: translateY(18px) scale(0.92);
            pointer-events: none;
            transition:
                opacity 0.28s cubic-bezier(0.22, 1, 0.36, 1),
                transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
                visibility 0.28s ease,
                filter 0.2s ease;
            animation: izonePulseRing 2.4s infinite;
        }

        .izone-scroll-top-btn.is-visible {
            opacity: 1;
            visibility: visible;
            transform: translateY(0) scale(1);
            pointer-events: auto;
        }

        .izone-scroll-top-btn:hover {
            transform: translateY(-3px) scale(1.04);
            filter: brightness(1.08);
        }

        .izone-scroll-top-btn:active {
            transform: translateY(0) scale(0.97);
        }

        .izone-scroll-top-arrow {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 22px;
            height: 22px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.18);
            font-size: 0.85rem;
            transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .izone-scroll-top-btn:hover .izone-scroll-top-arrow {
            transform: translateY(-2px);
        }

        @media (max-width: 576px) {
            .izone-scroll-top-btn {
                right: 16px;
                bottom: 18px;
                padding: 10px 14px;
                font-size: 0.82rem;
            }
        }
    `;
    document.head.appendChild(style);
}

function initScrollTopButton() {
    injectScrollTopStyles();

    if (document.getElementById("izone-scroll-top-btn")) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "izone-scroll-top-btn";
    btn.className = "izone-scroll-top-btn";
    btn.setAttribute("aria-label", "Lên đầu trang");
    btn.innerHTML = `
        <span class="izone-scroll-top-arrow">↑</span>
        <span>Lên đầu</span>
    `;

    btn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    const toggleVisibility = () => {
        const shouldShow = window.scrollY > 120;
        btn.classList.toggle("is-visible", shouldShow);
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();

    document.body.appendChild(btn);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initScrollTopButton);
} else {
    initScrollTopButton();
}