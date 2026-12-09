/* Central application navigation. Loaded after all feature modules. */
(function(){
  'use strict';

  // Delegate navigation from the document so screen controls continue to work
  // when feature modules update or replace parts of their own markup.
  document.addEventListener('click',event=>{
    const target=event.target instanceof Element ? event.target : event.target?.parentElement;
    if(!target)return;

    if(target.closest('#menuToggle') || target.closest('[data-back-home]')){
      event.preventDefault();
      showHome();
      return;
    }

    const button=target.closest('[data-screen]');
    if(!button)return;

    event.preventDefault();
    const screen=button.dataset.screen;
    if(screen==='monsters'){
      showAppScreen('monsterScreen');
      setSelectionVisible(true);
    }else if(screen==='spells'){
      openSpellScreen();
    }else if(screen==='items'){
      openItemScreen();
    }else if(screen==='shops'){
      openShopScreen();
    }else if(screen==='npcs'){
      openNpcScreen();
    }else if(screen==='loot'){
      openLootScreen();
    }else if(screen==='quickref'){
      openQuickReference();
    }else if(screen==='campaign'){
      openCampaignScreen();
    }else if(screen==='players'){
      openPlayer();
    }else{
      const title=button.querySelector('strong');
      document.getElementById('placeholderTitle').textContent=title?.textContent||'Coming soon';
      showAppScreen('placeholderScreen');
    }
  });

  // Expose the navigation entry points for other modules and browser tooling.
  window.showAppScreen=showAppScreen;
  window.showHome=showHome;
  window.refreshHomeBadges=refreshHomeBadges;

  // Boot only after all feature modules have initialised their shared state.
  refreshHomeBadges();
  showAppScreen('homeScreen');
})();
