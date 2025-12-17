/**
 * Main js file containing required custom scripts for the plugin.
 *
 * @author    WP Square
 * @package		fancy-elements-avada
 */

( function ( $ ) {
	'use strict';
	
	/**
	 * Initialize fancy tabs functionality
	 */
	function initFancyTabs() {
		$('.fea-fancy-tabs-content-wrapper').css('padding', '0');

		// Initialize tabs on page load
		$('.fea-fancy-tabs').each(function() {
			var $tabs = $(this);
			var $activeTab = $tabs.find('.fea-fancy-tabs-content-menu li.active');
			
			// If no active tab, activate the first one
			if (!$activeTab.length) {
				$activeTab = $tabs.find('.fea-fancy-tabs-content-menu li:first');
				$activeTab.addClass('active');
			}
			
			// Show the active tab content
			var activeIndex = $activeTab.find('a').attr('index');
			$tabs.find('.fea-fancy-tabs-shortcode-tab').hide();
			if (activeIndex) {
				$tabs.find('.fea-tab-content-' + activeIndex).show();
			}
		});
	}

	/**
	 * Handle tab click functionality
	 */
	function handleTabClicks() {
		$( document ).off( 'click.fea-tabs-main', '.fea-fancy-tab-function li' ).on( 'click.fea-tabs-main', '.fea-fancy-tab-function li',
			function( e ) {
				var eleParent,
					index;
				e.preventDefault();
				e.stopPropagation();
				eleParent = $( this ).closest( '.fea-fancy-tabs' );
				$( this ).tab( 'show' );
				$( eleParent ).find( '.fea-fancy-tabs-shortcode-tab' ).hide();
				index = $( this ).find('a').attr('index');
				$( eleParent ).find( '.fea-tab-content-' + index ).show();
				
				// Update active states
				$( eleParent ).find( '.fea-fancy-tabs-content-menu li' ).removeClass( 'active' );
				$( this ).addClass( 'active' );

			}
		);
	}

	$( document ).ready(
		function () {
			initFancyTabs();
			handleTabClicks();
		}
	);
}( jQuery ) );
