/* Central application navigation. Loaded after app.js and players.js. */
(function(){
  'use strict';
  document.getElementById('menuToggle').addEventListener('click', window.showHome);
  document.querySelectorAll('[data-screen]').forEach(button=>button.addEventListener('click',()=>{
    const screen=button.dataset.screen;
    if(screen==='monsters'){window.showAppScreen('monsterScreen');window.setSelectionVisible(true);}
    else if(screen==='spells'){window.openSpellScreen();}
    else if(screen==='items'){window.openItemScreen();}
    else if(screen==='shops'){window.openShopScreen();}
    else if(screen==='npcs'){window.openNpcScreen();}
    else if(screen==='loot'){window.openLootScreen();}
    else if(screen==='quickref'){window.openQuickReference();}
    else if(screen==='campaign'){window.openCampaignScreen();}
    else if(screen==='players'){window.openPlayer();}
    else{
      document.getElementById('placeholderTitle').textContent=button.querySelector('strong').textContent;
      window.showAppScreen('placeholderScreen');
    }
  }));
  // Delegate back navigation at the document level so it remains reliable even if a
  // feature module rebuilds part of its screen after initial navigation setup.
  document.addEventListener('click',event=>{
    const button=event.target.closest('[data-back-home]');
    if(!button)return;
    event.preventDefault();
    window.showHome();
  },true);

  // Boot only after all feature modules have initialised their shared state.
  window.refreshHomeBadges();
  window.showAppScreen('homeScreen');
})();
