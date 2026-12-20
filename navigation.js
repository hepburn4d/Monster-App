/* Central application navigation. Delegated handling keeps menu and back controls reliable. */
(function(){
  'use strict';

  function goHome(){
    window.showAppScreen('homeScreen');
    try {
      if(typeof window.refreshHomeBadges === 'function') window.refreshHomeBadges();
    } catch(error) {
      console.error('Home badge refresh failed:', error);
    }
  }

  document.addEventListener('click', function(event){
    const target = event.target;
    if(!target || typeof target.closest !== 'function') return;

    const back = target.closest('#menuToggle, [data-back-home]');
    if(back){
      event.preventDefault();
      goHome();
      return;
    }

    const button = target.closest('[data-screen]');
    if(!button) return;
    event.preventDefault();

    try {
      switch(button.dataset.screen){
        case 'monsters':
          window.showAppScreen('monsterScreen');
          if(typeof window.setSelectionVisible === 'function') window.setSelectionVisible(true);
          break;
        case 'spells': window.openSpellScreen(); break;
        case 'items': window.openItemScreen(); break;
        case 'shops': window.openShopScreen(); break;
        case 'npcs': window.openNpcScreen(); break;
        case 'loot': window.openLootScreen(); break;
        case 'quickref': window.openQuickReference(); break;
        case 'campaign': window.openCampaignScreen(); break;
        case 'players': window.openPlayer(); break;
        default:
          document.getElementById('placeholderTitle').textContent =
            button.querySelector('strong')?.textContent || 'Coming soon';
          window.showAppScreen('placeholderScreen');
      }
    } catch(error) {
      console.error('Navigation failed for section:', button.dataset.screen, error);
    }
  }, true);

  // Keep the build identifier in the global bottom-right footer only.
  document.querySelector('.home-footer .app-version')?.remove();

  // Expose consistent navigation helpers for feature modules and other controls.
  window.showHome = goHome;
  window.showAppScreen = window.showAppScreen || showAppScreen;

  try {
    if(typeof window.refreshHomeBadges === 'function') window.refreshHomeBadges();
  } catch(error) {
    console.error('Initial home badge refresh failed:', error);
  }
  window.showAppScreen('homeScreen');
})();
