var FusionPageBuilder = FusionPageBuilder || {};

( function( $ ) {

	// Wait for FusionPageBuilder to be available
	function initFancyTabsView() {
		if ( typeof FusionPageBuilder.ParentElementView !== 'undefined' ) {
			
			// Create the fancy tabs element view
			FusionPageBuilder.fea_fancy_tabs = FusionPageBuilder.ParentElementView.extend( {

				/**
				 * Runs after view DOM is patched.
				 *
				 * @since 2.0
				 * @return {void}
				 */
				afterPatch: function() {
					this._refreshJs();
					this._handleTabs();
				},

				/**
				 * Handle tabs functionality.
				 *
				 * @since 1.0
				 * @return {void}
				 */
				_handleTabs: function() {
					var self = this;
					var $element = this.$el.find('.fea-fancy-tabs');
					
					if (!$element.length) {
						return;
					}
					
					// Store current active tab
					var currentActiveIndex = this.activeTabIndex || '1';
					
					// Set up tab click handlers
					$element.find('.fea-fancy-tab-function a').off('click.fea-tabs').on('click.fea-tabs', function(e) {
						e.preventDefault();
						e.stopPropagation();
						
						var $this = $(this);
						var index = $this.attr('index');
						
						// Store the active index
						self.activeTabIndex = index;
						
						// Switch tabs
						self._switchTab($element, index);
					});
					
					// Restore active tab state after a short delay
					setTimeout(function() {
						self._restoreActiveTab($element, currentActiveIndex);
					}, 100);
				},

				/**
				 * Switch to a specific tab.
				 *
				 * @since 1.0
				 * @param {jQuery} $element The tabs element.
				 * @param {string} index The tab index to switch to.
				 * @return {void}
				 */
				_switchTab: function($element, index) {
					// Hide all tab contents
					$element.find('.fea-fancy-tabs-shortcode-tab').hide();
					
					// Remove active class from all tabs
					$element.find('.fea-fancy-tabs-content-menu li').removeClass('active');
					
					// Show selected tab content
					$element.find('.fea-tab-content-' + index).show();
					
					// Add active class to selected tab
					$element.find('.fea-fancy-tabs-content-menu li a[index="' + index + '"]').parent().addClass('active');
				},

				/**
				 * Restore active tab state.
				 *
				 * @since 1.0
				 * @param {jQuery} $element The tabs element.
				 * @param {string} activeIndex The active tab index.
				 * @return {void}
				 */
				_restoreActiveTab: function($element, activeIndex) {
					if (activeIndex) {
						this._switchTab($element, activeIndex);
					}
				},

				/**
				 * Runs before view DOM is patched.
				 *
				 * @since 1.0
				 * @return {void}
				 */
				beforePatch: function() {
					var $element = this.$el.find('.fea-fancy-tabs');
					if ($element.length) {
						var $activeTab = $element.find('.fea-fancy-tabs-content-menu li.active');
						var activeIndex = $activeTab.find('a').attr('index');
						this.activeTabIndex = activeIndex || '1';
					}
				},
			} );
		}
	}

	$( document ).ready( function() {
		initFancyTabsView();
	} );
	
	// Also try to initialize when FusionPageBuilder becomes available
	$( document ).on( 'fusion-builder-ready', function() {
		setTimeout(function() {
			initFancyTabsView();
		}, 100);
	});
	
	// Global tab functionality for non-builder contexts
	$(document).on('click', '.fea-fancy-tab-function a', function(e) {
		e.preventDefault();
		var $this = $(this);
		var $parent = $this.closest('.fea-fancy-tabs');
		var index = $this.attr('index');
		
		// Hide all tab contents
		$parent.find('.fea-fancy-tabs-shortcode-tab').hide();
		
		// Remove active class from all tabs
		$parent.find('.fea-fancy-tabs-content-menu li').removeClass('active');
		
		// Show selected tab content
		$parent.find('.fea-tab-content-' + index).show();
		
		// Add active class to selected tab
		$this.parent().addClass('active');
	});
	
	// Try to initialize periodically until FusionPageBuilder is available
	var initInterval = setInterval(function() {
		if (typeof FusionPageBuilder !== 'undefined' && typeof FusionPageBuilder.ParentElementView !== 'undefined') {
			initFancyTabsView();
			clearInterval(initInterval);
		}
	}, 100);

}( jQuery ) );
