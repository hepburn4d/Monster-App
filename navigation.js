/* Central application navigation. Loaded after all feature modules. */
(function(){
  'use strict';

  // Capture navigation clicks before feature-level handlers or overlays can
  // stop propagation. This also covers buttons inside dynamically rendered UI.
  document.addEventListener('click',function(event){
    const target=event.target instanceof Element ? event.target : event.target?.parentElement;
    if(!target)return;

    const back=target.closest('#menuToggle, [data-back-home]');
    if(back){
      event.preventDefault();
      window.showAppScreen('homeScreen');
      try{window.refreshHomeBadges();}catch(error){console.error('Home badge refresh failed:',error);}
      return;
    }

    const button=target.closest('[data-screen]');
    if(!button)return;

    event.preventDefault();
    const screen=button.dataset.screen;
    try{
      switch(screen){
        case 'monsters':
          window.showAppScreen('monsterScreen');
          window.setSelectionVisible(true);
          break;
        case 'spells': window.openSpellScreen(); break;
        case 'items': window.openItemScreen(); break;
        case 'shops': window.openShopScreen(); break;
        case 'npcs': window.openNpcScreen(); break;
        case 'loot': window.openLootScreen(); break;
        case 'quickref': window.openQuickReference(); break;
        case 'campaign': window.openCampaignScreen(); break;
        case 'players': window.openPlayer(); break;
        default: {
          const title=button.querySelector('strong');
          document.getElementById('placeholderTitle').textContent=title?.textContent||'Coming soon';
          window.showAppScreen('placeholderScreen');
        }
      }
    }catch(error){
      console.error('Navigation failed for screen "'+screen+'":',error);
    }
  },true);

  // Explicitly expose the navigation API for every feature module.
  window.showAppScreen=showAppScreen;
  window.showHome=showHome;
  window.refreshHomeBadges=refreshHomeBadges;

  // Initialise the home screen after all feature modules have loaded.
  try{
    refreshHomeBadges();
    showAppScreen('homeScreen');
  }catch(error){
    console.error('Application navigation initialisation failed:',error);
  }
})();
