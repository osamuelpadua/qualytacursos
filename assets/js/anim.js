/**
 * Animações de entrada — substitui a parte do frontend do Elementor que remove
 * .elementor-invisible quando o elemento entra na viewport.
 *
 * Sem isto os 65 elementos animados da página ficariam permanentemente invisíveis,
 * porque o CSS de animação do Elementor mantém opacity:0 até a classe sair.
 */
(function () {
	'use strict';

	function animationOf(el) {
		var raw = el.getAttribute('data-settings');
		if (!raw) return null;
		try {
			var cfg = JSON.parse(raw);
			return cfg._animation && cfg._animation !== 'none' ? cfg : null;
		} catch (e) {
			return null;
		}
	}

	function reveal(el, cfg) {
		var delay = parseInt(cfg._animation_delay, 10) || 0;
		setTimeout(function () {
			el.classList.remove('elementor-invisible');
			el.classList.add('animated', cfg._animation);
		}, delay);
	}

	function init() {
		var targets = [].slice.call(document.querySelectorAll('.elementor-invisible'));
		if (!targets.length) return;

		// Sem IntersectionObserver ou com movimento reduzido: mostra tudo de imediato.
		var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (!('IntersectionObserver' in window) || reduced) {
			targets.forEach(function (el) { el.classList.remove('elementor-invisible'); });
			return;
		}

		var io = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (!entry.isIntersecting) return;
				var cfg = animationOf(entry.target);
				io.unobserve(entry.target);
				if (cfg) reveal(entry.target, cfg);
				else entry.target.classList.remove('elementor-invisible');
			});
		}, { rootMargin: '0px 0px -10% 0px', threshold: 0 });

		targets.forEach(function (el) { io.observe(el); });
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}
})();
