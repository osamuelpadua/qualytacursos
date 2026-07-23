/**
 * Toggle do FAQ — substitui o widget "toggle" do Elementor sem jQuery.
 *
 * O CSS do Elementor já resolve os ícones (aberto/fechado) a partir da classe
 * .elementor-active no título; aqui só alternamos essa classe, o aria-expanded
 * e a exibição do painel ligado pelo aria-controls.
 */
(function () {
	'use strict';

	function toggleItem(title) {
		var panel = document.getElementById(title.getAttribute('aria-controls'));
		if (!panel) return;

		var open = title.classList.toggle('elementor-active');
		title.setAttribute('aria-expanded', open ? 'true' : 'false');
		panel.classList.toggle('elementor-active', open);
		panel.style.display = open ? 'block' : '';
		panel.hidden = !open;
	}

	document.addEventListener('click', function (e) {
		var title = e.target.closest('.elementor-tab-title');
		if (title) toggleItem(title);
	});

	// Acessibilidade: o título é role="button", então Enter/Espaço devem acioná-lo
	document.addEventListener('keydown', function (e) {
		if (e.key !== 'Enter' && e.key !== ' ') return;
		var title = e.target.closest('.elementor-tab-title');
		if (!title) return;
		e.preventDefault();
		toggleItem(title);
	});

	// Estado inicial: fecha todos os painéis, respeitando os já marcados como ativos
	document.addEventListener('DOMContentLoaded', function () {
		document.querySelectorAll('.elementor-tab-content').forEach(function (panel) {
			panel.hidden = !panel.classList.contains('elementor-active');
		});
	});
})();
