/* Source JS block 1 */
const lightLogoSrc = "https://files.easy-orders.net/1793459950183954815.webp";
const darkLogoSrc  = "https://files.easy-orders.net/1793459950472177639.webp";

const sunIconHTML = `
  <circle cx="12" cy="12" r="5"></circle>
  <line x1="12" y1="1" x2="12" y2="3"></line>
  <line x1="12" y1="21" x2="12" y2="23"></line>
  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
  <line x1="1" y1="12" x2="3" y2="12"></line>
  <line x1="21" y1="12" x2="23" y2="12"></line>
  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
`;

const moonIconHTML = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>`;

function blUpdateThemeState(isDark) {
  const icons = document.querySelectorAll('.bl-theme-icon');
  icons.forEach(icon => {
    icon.innerHTML = isDark ? sunIconHTML : moonIconHTML;
  });

  const logoImg = document.getElementById('blLogoImg');
  if (logoImg) {
    logoImg.src = isDark ? darkLogoSrc : lightLogoSrc;
  }
}

function blToggleDarkMode() {
  const isDark = document.documentElement.classList.toggle('bl-dark-mode');
  document.body.classList.toggle('bl-dark-mode', isDark);
  blUpdateThemeState(isDark);
}

function blToggleDesktopMenu(e) {
  e.stopPropagation();
  document.getElementById('blDesktopDropdown').classList.toggle('open');
  document.getElementById('blMenuBtn').classList.toggle('open');
}

document.addEventListener('click', function(e) {
  const dropdown = document.getElementById('blDesktopDropdown');
  const btn = document.getElementById('blMenuBtn');
  if (dropdown && !dropdown.contains(e.target) && e.target !== btn && !btn.contains(e.target)) {
    dropdown.classList.remove('open');
    btn.classList.remove('open');
  }
});

function blOpenMenu() {
  document.getElementById('blMenuOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function blCloseMenu() {
  document.getElementById('blMenuOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

function blToggleSearch() {
  const panel = document.getElementById('blSearchPanel');
  panel.classList.toggle('open');
  if (panel.classList.contains('open')) {
    setTimeout(function () {
      const input = document.getElementById('bl-header-search');
      if (input) input.focus();
    }, 50);
  }
}

function blCloseSearch() {
  const panel = document.getElementById('blSearchPanel');

  if (panel) {
    panel.classList.remove('open');
  }

  /* عند الضغط على X يتم مسح البحث وإلغاء نتيجته */
  if (typeof clearHeaderSearch === 'function') {
    clearHeaderSearch(false);
    return;
  }

  const input = document.getElementById('bl-header-search');
  if (input) input.value = '';
}

function blHandleSearch(el) {
  if (typeof handleSearch === 'function') {
    handleSearch(el);
  }
}

function blSetSpacer() {
  const header = document.querySelector('.bl-custom-header');
  const spacer = document.getElementById('blHeaderSpacer');
  if (header && spacer) {
    spacer.style.height = header.offsetHeight + 'px';
  }
}

window.addEventListener('load', blSetSpacer);
window.addEventListener('resize', blSetSpacer);
blSetSpacer();

/* Source JS block 2 */
const MOBILE_BREAKPOINT = 680;

function getPerPage() {
  return window.innerWidth <= MOBILE_BREAKPOINT ? 12 : 18;
}

let PER_PAGE = getPerPage();
let currentPage = 1;
let sortOrder = "newest";
let headerSearchQuery = "";
let filteredCards = [];

const ALL_CARDS = [
  {theme:'nature',cat:'fashion',color:'light',name:'Nature Fashion',url:'https://nature-fashion.myeasyorders.com',img:'https://files.easy-orders.net/1793451199635543976.webp'},
  {theme:'nature',cat:'perfumes',color:'light',name:'Nature Perfumes',url:'https://nature-perfumes.myeasyorders.com',img:'https://files.easy-orders.net/1793451196268663997.webp'},
  {theme:'nature',cat:'furniture',color:'light',name:'Nature Furniture',url:'https://nature-furniture.myeasyorders.com',img:'https://files.easy-orders.net/1793451200311352313.webp'},
  {theme:'nature',cat:'watches',color:'light',name:'Nature Glasses',url:'https://nature-glasses.myeasyorders.com',img:'https://files.easy-orders.net/1793451200540475844.webp'},
  {theme:'nature',cat:'cosmetics',color:'light',name:'Nature Cosmetics',url:'https://nature-cosmetics.myeasyorders.com',bestSeller:true,img:'https://files.easy-orders.net/1793451193814497225.webp'},
  {theme:'nature',cat:'gifts',color:'light',name:'Nature Handmade',url:'https://nature-handmade.myeasyorders.com/',img:'https://files.easy-orders.net/1793451201829409764.webp'},
  {theme:'nature',cat:'pets',color:'light',name:'Nature Pets',url:'https://nature-pets.myeasyorders.com',img:'https://files.easy-orders.net/1793451201815461804.webp'},
  {theme:'nature',cat:'kids',color:'light',name:'Nature Kids',url:'https://nature-kids.myeasyorders.com/',img:'https://files.easy-orders.net/1793451201908261635.webp'},
  {theme:'nature',cat:'jewelry',color:'light',name:'Nature Jewelry',url:'https://nature-jewelry.myeasyorders.com',bestSeller:true,img:'https://files.easy-orders.net/1793451201570319566.webp'},

  {theme:'hype',cat:'perfumes',color:'light',name:'Hype Perfumes',url:'https://hype-perfumes.myeasyorders.com',img:'https://files.easy-orders.net/1793452520596955457.webp'},
  {theme:'hype',cat:'electronics',color:'light',name:'Hype Electronics',url:'https://hype-electronics.myeasyorders.com',img:'https://files.easy-orders.net/1793452441701500263.webp'},
  {theme:'hype',cat:'garden',color:'light',name:'Hype Garden',url:'https://hype-garden.myeasyorders.com',img:'https://files.easy-orders.net/1793452522419326060.webp'},
  {theme:'hype',cat:'fashion',color:'dark',name:'Hype Dark',url:'https://hype-dark.myeasyorders.com',img:'https://files.easy-orders.net/1793452464326807201.webp'},
  {theme:'hype',cat:'fashion',color:'light',name:'Hype Fashion',url:'https://hype-fashion.myeasyorders.com',img:'https://files.easy-orders.net/1793452446133561687.webp'},
  {theme:'hype',cat:'kitchen',color:'light',name:'Hype Kitchen',url:'https://hype-kitchen.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1793452465522824413.webp'},
  {theme:'hype',cat:'automotive',color:'light',name:'Hype Cars',url:'https://hype-cars.myeasyorders.com/',img:'https://files.easy-orders.net/1793452468512287358.webp'},
  {theme:'hype',cat:'books',color:'light',name:'Hype Books',url:'https://hype-books.myeasyorders.com/',img:'https://files.easy-orders.net/1793452472649505956.webp'},
  {theme:'hype',cat:'digital',color:'dark',name:'Hype Gamers',url:'https://hype-gamers.myeasyorders.com/',img:'https://files.easy-orders.net/1793452472649644998.webp'},
  {theme:'hype',cat:'general',color:'light',name:'Hype General',url:'https://hype-general.myeasyorders.com/',img:'https://files.easy-orders.net/1793452467721055950.webp'},
  {theme:'hype',cat:'tools',color:'light',name:'Hype Tools',url:'https://hype-tools.myeasyorders.com/',img:'https://files.easy-orders.net/1793452467351497736.webp'},
  {theme:'hype',cat:'jewelry',color:'light',name:'Hype Jewelry',url:'https://hype-jewelry.myeasyorders.com',img:'https://files.easy-orders.net/1793452465209243368.webp'},

  {theme:'elite',cat:'fashion',color:'light',name:'ELITE AVYRO',url:'https://avyro-elite.myeasyorders.com',img:'https://files.easy-orders.net/1793452964687043370.webp'},
  {theme:'elite',cat:'watches',color:'light',name:'ELITE WALLETS',url:'https://elite-wallets.myeasyorders.com',img:'https://files.easy-orders.net/1793452965476513064.webp'},
  {theme:'elite',cat:'furniture',color:'light',name:'ELITE FURNITURE',url:'https://elite-furniture.myeasyorders.com',img:'https://files.easy-orders.net/1793452965788516371.webp'},
  {theme:'elite',cat:'health',color:'light',name:'ELITE Fit',url:'https://elite-supplements.myeasyorders.com',img:'https://files.easy-orders.net/1793452966348955445.webp'},
  {theme:'elite',cat:'fashion',color:'light',name:'ELITE SPORTS',url:'https://elite-sport.myeasyorders.com',img:'https://files.easy-orders.net/1793452966331619134.webp'},
  {theme:'elite',cat:'furniture',color:'light',name:'ELITE GALLERY',url:'https://elite-gallery.myeasyorders.com',img:'https://files.easy-orders.net/1793452966626423968.webp'},

  {theme:'phoenix',cat:'cosmetics',color:'light',name:'PHOENIX Cosmetics',url:'https://phoenix-cosmetics.myeasyorders.com',img:'https://files.easy-orders.net/1793453462538085181.webp'},
  {theme:'phoenix',cat:'fashion',color:'light',name:'PHOENIX AVYRO',url:'https://phoenix-avyro.myeasyorders.com',img:'https://files.easy-orders.net/1793453464530980605.webp'},
  {theme:'phoenix',cat:'fashion',color:'light',name:'PHOENIX SPORTS',url:'https://phoenix-sports.myeasyorders.com',img:'https://files.easy-orders.net/1793453456621199059.webp'},
  {theme:'phoenix',cat:'shoes',color:'light',name:'PHOENIX BAGS',url:'https://phoenix-bags.myeasyorders.com',img:'https://files.easy-orders.net/1793453467816986525.webp'},
  {theme:'phoenix',cat:'health',color:'light',name:'Phoenix Gym Equipments',url:'https://phoenix-gym.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1793453467977049064.webp'},
  {theme:'phoenix',cat:'shoes',color:'light',name:'Phoenix Shoes',url:'https://phoenix-shoes.myeasyorders.com/',img:'https://files.easy-orders.net/1793453468242822081.webp'},
  {theme:'phoenix',cat:'shoes',color:'light',name:'Phoenix Wallets',url:'https://phoenix-wallets.myeasyorders.com/',img:'https://files.easy-orders.net/1793453468167982156.webp'},
  {theme:'phoenix',cat:'watches',color:'light',name:'Phoenix Glasses',url:'https://phoenix-glasses.myeasyorders.com/',img:'https://files.easy-orders.net/1793453468242805652.webp'},

  {theme:'pearl',cat:'furniture',color:'light',name:'Peral Gallery',url:'https://peral-gallery.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1793454753389326557.webp'},
  {theme:'pearl',cat:'perfumes',color:'light',name:'Pearl Perfume',url:'https://pearl-perfume.myeasyorders.com/',img:'https://files.easy-orders.net/1793454751952600717.webp'},
  {theme:'pearl',cat:'watches',color:'light',name:'Pearl Watches',url:'https://pearl-watches.myeasyorders.com',img:'https://files.easy-orders.net/1793454753223671526.webp'},
  {theme:'pearl',cat:'shoes',color:'light',name:'Peral Bags',url:'https://pearl-bags.myeasyorders.com/',img:'https://files.easy-orders.net/1793454746308081254.webp'},
  {theme:'pearl',cat:'fashion',color:'light',name:'Luxury Fashion',url:'https://luxury-fashion.myeasyorders.com',img:'https://files.easy-orders.net/1793454753552526703.webp'},
  {theme:'pearl',cat:'jewelry',color:'light',name:'Peral Jewelry',url:'https://peral-jewelry.myeasyorders.com',img:'https://files.easy-orders.net/1793454753099518199.webp'},

  {theme:'blast',cat:'gifts',color:'light',name:'Blast Handmade',url:'https://blast-handmade.myeasyorders.com',img:'https://files.easy-orders.net/1793455125144192922.webp'},
  {theme:'blast',cat:'kids',color:'light',name:'Blast Kids',url:'https://blast-kids.myeasyorders.com',bestSeller:true,img:'https://files.easy-orders.net/1793455126932049513.webp'},
  {theme:'blast',cat:'pets',color:'light',name:'Blast Pets',url:'https://blast-pets.myeasyorders.com',img:'https://files.easy-orders.net/1793455137611009086.webp'},
  {theme:'blast',cat:'digital',color:'dark',name:'Blast Gamers',url:'https://blast-gamers.myeasyorders.com',bestSeller:true,img:'https://files.easy-orders.net/1793455135729437527.webp'},
  {theme:'blast',cat:'books',color:'light',name:'Blast Books',url:'https://blast-books.myeasyorders.com',img:'https://files.easy-orders.net/1793455137459059245.webp'},
  {theme:'blast',cat:'kids',color:'light',name:'Blast Children',url:'https://blast-children.myeasyorders.com/',img:'https://files.easy-orders.net/1793455141897709512.webp'},
  {theme:'blast',cat:'garden',color:'light',name:'Blast Garden',url:'https://blast-garden.myeasyorders.com/',img:'https://files.easy-orders.net/1793455141897697596.webp'},

  {theme:'volta',cat:'health',color:'dark',name:'Dark Supplements',url:'https://dark-supplements.myeasyorders.com/',img:'https://files.easy-orders.net/1793456111281900908.webp'},
  {theme:'volta',cat:'health',color:'light',name:'Volta Supplements',url:'https://volta-supplements.myeasyorders.com/',img:'https://files.easy-orders.net/1793455880006796741.webp'},
  {theme:'volta',cat:'digital',color:'dark',name:'Volta Gamers',url:'https://volta-gamers.myeasyorders.com/',img:'https://files.easy-orders.net/1793456082060592332.webp'},
  {theme:'volta',cat:'electronics',color:'light',name:'Volta Electronics',url:'https://volta-electronics.myeasyorders.com/',img:'https://files.easy-orders.net/1793455888618406132.webp'},
  {theme:'volta',cat:'shoes',color:'light',name:'Volta Bags',url:'https://volta-bags.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1793455889150983767.webp'},
  {theme:'volta',cat:'electronics',color:'dark',name:'Dark Electronics',url:'https://dark-electronics.myeasyorders.com/',img:'https://files.easy-orders.net/1793455891405319665.webp'},
  {theme:'volta',cat:'health',color:'light',name:'Volta Sports',url:'https://volta-sports.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1793455888567189141.webp'},
  {theme:'volta',cat:'tools',color:'light',name:'Volta Tools',url:'https://volta-tools.myeasyorders.com/',img:'https://files.easy-orders.net/1793455889609978661.webp'},
  {theme:'volta',cat:'automotive',color:'light',name:'Volta Cars',url:'https://volta-cars.myeasyorders.com/',img:'https://files.easy-orders.net/1793455891388722102.webp'},
  {theme:'volta',cat:'kitchen',color:'light',name:'Volta Kitchen',url:'https://volta-kitchen.myeasyorders.com/',img:'https://files.easy-orders.net/1793455891405336749.webp'},

  {theme:'sharp',cat:'fashion',color:'light',name:'Sharp Menswear',url:'https://sharp-mens-wear.myeasyorders.com',bestSeller:true,img:'https://files.easy-orders.net/1793456945007883132.webp'},
  {theme:'sharp',cat:'fashion',color:'light',name:'Sharp Womenswear',url:'https://sharp-women-wear.myeasyorders.com/',img:'https://files.easy-orders.net/1793456945370863515.webp'},
  {theme:'sharp',cat:'shoes',color:'light',name:'Sharp Bags',url:'https://sharp-bags.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1793456952430364633.webp'},
  {theme:'sharp',cat:'jewelry',color:'light',name:'Sharp Jewelry',url:'https://sharp-jewelry.myeasyorders.com',img:'https://files.easy-orders.net/1793456952431815064.webp'},
  {theme:'sharp',cat:'watches',color:'light',name:'Sharp Watches',url:'https://sharp-watches.myeasyorders.com',img:'https://files.easy-orders.net/1793456951807416017.webp'},
  {theme:'sharp',cat:'perfumes',color:'light',name:'Sharp Perfumes',url:'https://sharp-perfumes.myeasyorders.com',img:'https://files.easy-orders.net/1793456953133344853.webp'},
  {theme:'sharp',cat:'cosmetics',color:'light',name:'Sharp Cosmetics',url:'https://sharp-cosmatics.myeasyorders.com',img:'https://files.easy-orders.net/1793456951370359390.webp'},
  {theme:'sharp',cat:'gifts',color:'light',name:'Sharp Handmade',url:'https://sharp-handmade.myeasyorders.com',img:'https://files.easy-orders.net/1793456953668223888.webp'},

  {theme:'prime',cat:'garden',color:'light',name:'Prime Garden',url:'https://prime-garden.myeasyorders.com/',img:'https://files.easy-orders.net/1793458020267700140.webp'},
  {theme:'prime',cat:'electronics',color:'light',name:'Prime Electronics',url:'https://prime-electronics.myeasyorders.com/',img:'https://files.easy-orders.net/1793458034169649188.webp'},
  {theme:'prime',cat:'kitchen',color:'light',name:'Prime Kitchen',url:'https://prime-kitchen.myeasyorders.com/',img:'https://files.easy-orders.net/1793458031471055618.webp'},
  {theme:'prime',cat:'furniture',color:'light',name:'Prime Furniture',url:'https://prime-furniture.myeasyorders.com/',img:'https://files.easy-orders.net/1793458033790543919.webp'},
  {theme:'prime',cat:'food',color:'light',name:'Prime Foods',url:'https://prime-foods.myeasyorders.com/',img:'https://files.easy-orders.net/1793458032754345463.webp'},
  {theme:'prime',cat:'pets',color:'light',name:'Prime Pets',url:'https://prime-pets.myeasyorders.com/',img:'https://files.easy-orders.net/1793458033734077197.webp'},
  {theme:'prime',cat:'books',color:'light',name:'Prime Books',url:'https://prime-books.myeasyorders.com/',img:'https://files.easy-orders.net/1793458034167459397.webp'},
  {theme:'prime',cat:'general',color:'light',name:'Prime General',url:'https://prime-general.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1793458031037107308.webp'},
  {theme:'prime',cat:'automotive',color:'light',name:'Prime Cars',url:'https://prime-cars.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1793458034367697665.webp'},

  {theme:'seven',cat:'fashion',color:'light',name:'Seven Egy',url:'https://sevenegy.myeasyorders.com/',bestSeller:true,img:'https://easyorders.fra1.digitaloceanspaces.com/1787078432485584331.webp'},
  {theme:'seven',cat:'fashion',color:'light',name:'Seven Fashion',url:'https://seventeen-fashion.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1793461995334172588.webp'},
  {theme:'seven',cat:'shoes',color:'light',name:'Seven Bags',url:'https://seven-bags.myeasyorders.com/',img:'https://files.easy-orders.net/1793462002030929887.webp'},
  {theme:'seven',cat:'electronics',color:'light',name:'Seven Electronics',url:'https://seven-electronics.myeasyorders.com/',img:'https://files.easy-orders.net/1793462030210112461.webp'},
  {theme:'seven',cat:'fashion',color:'light',name:"Seven Women's Wear",url:'https://seven-womenwear.myeasyorders.com/',img:'https://files.easy-orders.net/1793462038182117047.webp'},
  {theme:'seven',cat:'shoes',color:'light',name:'Seven Shoes',url:'https://seven-shoes.myeasyorders.com/',img:'https://files.easy-orders.net/1793461649000958807.webp'},
  {theme:'seven',cat:'watches',color:'light',name:'Seven Glasses',url:'https://seven-glasses.myeasyorders.com/',img:'https://files.easy-orders.net/1793461652861292004.webp'},
  {theme:'seven',cat:'fashion',color:'light',name:'Seven Gym Wears',url:'https://seven-gymwear.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1793461652802514790.webp'},
  {theme:'seven',cat:'fashion',color:'light',name:'Seven Swimwear',url:'https://seven-swimwear.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1793461654109741012.webp'},
  {theme:'seven',cat:'kids',color:'light',name:'Seven Kids',url:'https://seven-kids.myeasyorders.com/',img:'https://files.easy-orders.net/1793461653111396782.webp'},

  {theme:'nono',cat:['kids','toys'],color:'light',name:'Nono Kids',url:'https://nono-kidss.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1793457304973524846.webp'},
  {theme:'nono',cat:['kids'],color:'light',name:'Nono Clothes',url:'https://nono-clothes.myeasyorders.com/',img:'https://files.easy-orders.net/1793457311892318584.webp'},
  {theme:'nono',cat:['kids','toys'],color:'light',name:'Nono Toys',url:'https://nono-toys.myeasyorders.com/',img:'https://files.easy-orders.net/1793457311892215475.webp'},
  {theme:'nono',cat:['kids','books'],color:'light',name:'Nono Books',url:'https://nono-books.myeasyorders.com/',img:'https://files.easy-orders.net/1793457311763248011.webp'},
  {theme:'nono',cat:['gifts'],color:'light',name:'Nono Gifts',url:'https://nono-gifts.myeasyorders.com/',img:'https://files.easy-orders.net/1793457311026657193.webp'},

 {theme:'convert',cat:'tools',color:'light',name:'Convert Tools',url:'https://convert-tools.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1793461241449588504.webp'},
  {theme:'convert',cat:['digital','toys'],color:'dark',name:'Convert Gamers',url:'https://convert-gamers.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1793461249270609738.webp'},
  {theme:'convert',cat:'electronics',color:'light',name:'Convert Electronics',url:'https://convert-electronics.myeasyorders.com/',img:'https://files.easy-orders.net/1793461245288114297.webp'},
  {theme:'convert',cat:'fashion',color:'light',name:'Convert Fashion',url:'https://convert-fashion.myeasyorders.com/',img:'https://files.easy-orders.net/1793461252788286925.webp'},
  {theme:'convert',cat:'garden',color:'light',name:'Convert Garden',url:'https://convert-garden.myeasyorders.com/',img:'https://files.easy-orders.net/1793461264454894399.webp'},
  {theme:'convert',cat:'kitchen',color:'light',name:'Convert Kitchen',url:'https://convert-kitchen.myeasyorders.com/',img:'https://files.easy-orders.net/1793460840240966660.webp'},
  {theme:'convert',cat:'jewelry',color:'light',name:'Convert Jewelry',url:'https://convert-jewelry.myeasyorders.com/',img:'https://files.easy-orders.net/1793460764571509802.webp'},
  {theme:'convert',cat:'books',color:'light',name:'Convert Books',url:'https://convert-books.myeasyorders.com/',img:'https://files.easy-orders.net/1793460770172159531.webp'},
  {theme:'convert',cat:'automotive',color:'light',name:'Convert Cars',url:'https://convert-cars.myeasyorders.com/',img:'https://files.easy-orders.net/1793460770610306374.webp'},
  {theme:'convert',cat:'general',color:'light',name:'Convert General',url:'https://convert-general.myeasyorders.com/',img:'https://files.easy-orders.net/1793460770803391552.webp'},
  {theme:'convert',cat:'perfumes',color:'light',name:'Convert Perfumes',url:'https://convert-perfumes.myeasyorders.com/',img:'https://files.easy-orders.net/1793460769554331905.webp'},

  {theme:'pure',cat:'furniture',color:'light',name:'Pure Furniture',url:'https://pure-furniture.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1793459012926572351.webp'},
  {theme:'pure',cat:'fashion',color:'light',name:'Pure Fashion',url:'https://pure-fashion.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1793458857391032680.webp'},
  {theme:'pure',cat:'furniture',color:'light',name:'Pure Home Decore',url:'https://pure-homedecore.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1793458903911057246.webp'},
  {theme:'pure',cat:'food',color:'light',name:'Pure Chocolate',url:'https://pure-food.myeasyorders.com/',img:'https://files.easy-orders.net/1793458875311487964.webp'},
  {theme:'pure',cat:'pets',color:'light',name:'Pure Pets',url:'https://pure-pets.myeasyorders.com/',img:'https://files.easy-orders.net/1793458875167763430.webp'},
  {theme:'pure',cat:'gifts',color:'light',name:'Pure Flowers',url:'https://pure-flower.myeasyorders.com/',img:'https://files.easy-orders.net/1793458873759102672.webp'},

  {theme:'void',cat:'cosmetics',color:'light',name:'Void Cosmetics',url:'https://void-cosmetics.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1793458590059570775.webp'},
  {theme:'void',cat:'fashion',color:'light',name:'Void Fashion',url:'https://void-fashion.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1793458596346397345.webp'},
  {theme:'void',cat:'watches',color:'light',name:'Void Watches',url:'https://void-watches.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1793458596316246856.webp'},
  {theme:'void',cat:'shoes',color:'light',name:'Void Shoes',url:'https://void-shoes.myeasyorders.com/',img:'https://files.easy-orders.net/1793458590059570748.webp'},
  {theme:'void',cat:['gifts','jewelry'],color:'light',name:'Void Handmade',url:'https://void-handmade.myeasyorders.com/',img:'https://files.easy-orders.net/1793458591525713559.webp'},
  {theme:'void',cat:'electronics',color:'light',name:'Void Electronics',url:'https://void-electronic.myeasyorders.com/',img:'https://files.easy-orders.net/1793458587563968367.webp'},

  {theme:'easyfood',cat:'food',color:'light',name:'Easyfood Bite',url:'https://easyfood-bite.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1790084660924997221.webp'},
  {theme:'easyfood',cat:'food',color:'light',name:'Easyfood Coffee',url:'https://easyfood-coffee.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1790084652548573895.webp'},
  {theme:'easyfood',cat:'health',color:'light',name:'Easyfood Supplements',url:'https://easyfood-supplements.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1790084641685545953.webp'},
  {theme:'easyfood',cat:'food',color:'light',name:'Easyfood Desserts',url:'https://easyfood-dessert.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1790084628644883580.webp'},
  {theme:'easyfood',cat:'food',color:'light',name:'Easyfood Breakfast',url:'https://easyfood-breakfast.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1790084701165310140.webp'},

  {theme:'vantage',cat:'cosmetics',color:'light',name:'Vantage Cosmetics',url:'https://vantage-cosmetics.myeasyorders.com/',img:'https://files.easy-orders.net/1790656735452112156.webp'},
  {theme:'vantage',cat:'fashion',color:'light',name:'Vantage Fashion',url:'https://vantage-fashion.myeasyorders.com/',img:'https://files.easy-orders.net/1790656750395790625.webp'},
  {theme:'vantage',cat:'furniture',color:'light',name:'Vantage Furniture',url:'https://vantage-homefurniture.myeasyorders.com/',img:'https://files.easy-orders.net/1790656772288811094.webp'},
  {theme:'vantage',cat:'furniture',color:'light',name:'Vantage Home Decor',url:'https://vontag-homedecore.myeasyorders.com/',img:'https://files.easy-orders.net/1790656805486576747.webp'},
  {theme:'vantage',cat:'electronics',color:'light',name:'Vantage Electronics',url:'https://vantage-electronic.myeasyorders.com/',img:'https://files.easy-orders.net/1790656823919346995.webp'},
  {theme:'vantage',cat:'perfumes',color:'light',name:'Vantage Perfume',url:'https://vantage-perfume.myeasyorders.com/',img:'https://files.easy-orders.net/1790656836373237097.webp'},
  {theme:'vantage',cat:'health',color:'light',name:'Vantage Sport',url:'https://vantage-sport.myeasyorders.com/',img:'https://files.easy-orders.net/1790656848566084839.webp'},
  {theme:'vantage',cat:'garden',color:'light',name:'Vantage Plant',url:'https://vantage-plant.myeasyorders.com/',img:'https://files.easy-orders.net/1790656860568168342.webp'},
  {theme:'vantage',cat:'garden',color:'light',name:'Vantage Flower',url:'https://vantage-flower.myeasyorders.com/',img:'https://files.easy-orders.net/1790656869960442363.webp'},
  {theme:'vantage',cat:'health',color:'light',name:'Vantage Supplements',url:'https://vantage-mokamelatgem.myeasyorders.com/',img:'https://files.easy-orders.net/1790656896137981631.webp'},
  {theme:'vantage',cat:'gifts',color:'light',name:'Vantage Handmade',url:'https://vantage-handmadeproduct.myeasyorders.com/',img:'https://files.easy-orders.net/1790656909922060473.webp'},
  {theme:'vantage',cat:'pets',color:'light',name:'Vantage Pets',url:'https://vantage-pets.myeasyorders.com/',img:'https://files.easy-orders.net/1790656918037970616.webp'},
  {theme:'vantage',cat:'general',color:'light',name:'Vantage Bicycle',url:'https://vantage-bicycle.myeasyorders.com/',img:'https://files.easy-orders.net/1790656933040106717.webp'},
  {theme:'vantage',cat:'kids',color:'light',name:'Vantage Kids Accessories',url:'https://vantage-kidsaccessories.myeasyorders.com/',img:'https://files.easy-orders.net/1790656965024353009.webp'},

  {theme:'lines',cat:'cosmetics',color:'light',name:'Lines Cosmetics',url:'https://lines-cosmetics.myeasyorders.com/',img:'https://files.easy-orders.net/1791279271389536750.webp'},
  {theme:'lines',cat:'fashion',color:'light',name:'Lines Fashion',url:'https://lines-fashion.myeasyorders.com/',img:'https://files.easy-orders.net/1791279316177032698.webp'},
  {theme:'lines',cat:'jewelry',color:'light',name:'Lines Jewelry',url:'https://lines-jewelry.myeasyorders.com/',img:'https://files.easy-orders.net/1791279351512237325.webp'},
  {theme:'lines',cat:'kids',color:'light',name:'Lines Kids',url:'https://lines-kids.myeasyorders.com/',img:'https://files.easy-orders.net/1791279397514706232.webp'},
  {theme:'lines',cat:'kids',color:'light',name:'Lines Kidstoys',url:'https://lines-kidstoys.myeasyorders.com/',img:'https://files.easy-orders.net/1791279444087418975.webp'},
  {theme:'lines',cat:'electronics',color:'light',name:'Lines Electronic',url:'https://lines-electronics.myeasyorders.com/',img:'https://files.easy-orders.net/1791279483526391489.webp'},
  {theme:'lines',cat:'shoes',color:'light',name:'Lines Bags',url:'https://lines-bags.myeasyorders.com/',img:'https://files.easy-orders.net/1791279514377440069.webp'},
  {theme:'lines',cat:'shoes',color:'light',name:'Lines Shoes',url:'https://lines-shoes.myeasyorders.com/',img:'https://files.easy-orders.net/1791279542740456832.webp'},

  {theme:'care',cat:'cosmetics',color:'light',name:'Care Cosmetics',url:'https://care-cosmetics.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1791278830427321304.webp'},
  {theme:'care',cat:'electronics',color:'light',name:'Care Electronics',url:'https://care-electronics.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1791278845047261623.webp'},
  {theme:'care',cat:'electronics',color:'dark',name:'Care Headphones',url:'https://care-headphones.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1791278834565108100.webp'},
  {theme:'care',cat:'jewelry',color:'light',name:'Care Jewelry',url:'https://care-jewelry.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1791278850403946303.webp'},
  {theme:'care',cat:'garden',color:'light',name:'Care Plants',url:'https://care-plants.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1791278853547881314.webp'},

  {theme:'spark',cat:'cosmetics',color:'light',name:'Spark Cosmetics',url:'https://spark-cosmetics.myeasyorders.com/',img:'https://files.easy-orders.net/1794850966737637242.webp'},
  {theme:'spark',cat:'watches',color:'light',name:'Spark Watches',url:'https://spark-watches-store.myeasyorders.com/',img:'https://files.easy-orders.net/1794850976085652300.webp'},
  {theme:'spark',cat:'furniture',color:'light',name:'Spark Furniture',url:'https://spark-furniture.myeasyorders.com/',img:'https://files.easy-orders.net/1794850971322052041.webp'},
  {theme:'spark',cat:'perfumes',color:'dark',name:'Spark Perfumes',url:'https://spark-perfumes.myeasyorders.com/',img:'https://files.easy-orders.net/1794850971383214248.webp'},
  {theme:'spark',cat:'fashion',color:'light',name:'Spark Men Fashion',url:'https://spark-men-fashion.myeasyorders.com/',img:'https://files.easy-orders.net/1794850971128098992.webp'},
  {theme:'spark',cat:'electronics',color:'light',name:'Spark Electronics',url:'https://spark-electronics.myeasyorders.com/',img:'https://files.easy-orders.net/1796677084408665523.webp'},
  {theme:'spark',cat:'fashion',color:'light',name:'Spark Fashion',url:'https://spark-fashion.myeasyorders.com/',img:'https://files.easy-orders.net/1794850971303790035.webp'},
  {theme:'spark',cat:'shoes',color:'light',name:'Spark Bags',url:'https://spark-bags.myeasyorders.com/',img:'https://files.easy-orders.net/1796677088038811810.webp'},

  {theme:'outline',cat:'books',color:'light',name:'Outline Books',url:'https://outline-books.myeasyorders.com',bestSeller:true,img:'https://files.easy-orders.net/1795370025313254241.webp'},
  {theme:'outline',cat:'jewelry',color:'light',name:'Outline Jewelry',url:'https://outline-jewelry.myeasyorders.com',bestSeller:true,img:'https://files.easy-orders.net/1795370039868104287.webp'},
  {theme:'outline',cat:'fashion',color:'light',name:'Outline Fashion',url:'https://outline-fashion.myeasyorders.com',bestSeller:true,img:'https://files.easy-orders.net/1795370038695965749.webp'},
  {theme:'outline',cat:'food',color:'light',name:'Outline Coffee',url:'https://outline-coffee.myeasyorders.com',bestSeller:true,img:'https://files.easy-orders.net/1795370039819376653.webp'},
  {theme:'outline',cat:'furniture',color:'light',name:'Outline Decore',url:'https://outline-decore.myeasyorders.com',bestSeller:true,img:'https://files.easy-orders.net/1795370037259232802.webp'},
  {theme:'outline',cat:['digital','electronics'],color:'dark',name:'Outline Gamers',url:'https://outline-gamers.myeasyorders.com',bestSeller:true,img:'https://files.easy-orders.net/1795370038426409312.webp'},
  {theme:'outline',cat:'shoes',color:'light',name:'Outline Shoes',url:'https://outline-shoes.myeasyorders.com',bestSeller:true,img:'https://files.easy-orders.net/1795370033546426927.webp'},
  {theme:'outline',cat:'toys',color:'light',name:'Outline Toys',url:'https://outline-toys.myeasyorders.com',bestSeller:true,img:'https://files.easy-orders.net/1795370037426764572.webp'},
 
  {theme:'velar',cat:'cosmetics',color:'light',name:'Velar Cosmetics',url:'https://velar-cosmetics.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1795543998686179987.webp'},
  {theme:'velar',cat:'fashion',color:'light',name:'Velar Fashion',url:'https://velar-fashion.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1795543999407634783.webp'},
  {theme:'velar',cat:['toys','general'],color:'light',name:'Velar Bicycle',url:'https://velar-bicycle.myeasyorders.com/',img:'https://files.easy-orders.net/1795543998687088700.webp'},
  {theme:'velar',cat:'shoes',color:'light',name:'Velar Shoes',url:'https://velar-shoes.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1795543998686912091.webp'},
  {theme:'velar',cat:'perfumes',color:'light',name:'Velar Perfumes',url:'https://velar-perfumes.myeasyorders.com/',img:'https://files.easy-orders.net/1795543998686673803.webp'},
  {theme:'velar',cat:'shoes',color:'light',name:'Velar Bags',url:'https://velar-bags.myeasyorders.com/',img:'https://files.easy-orders.net/1795543998686790256.webp'},
  {theme:'velar',cat:'electronics',color:'dark',name:'Velar Gamers',url:'https://velar-gamers.myeasyorders.com/',img:'https://files.easy-orders.net/1795544000855649085.webp'},
  {theme:'velar',cat:'jewelry',color:'light',name:'Velar Jewelry',url:'https://velar-jewelry.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1795543999557456262.webp'},
  {theme:'velar',cat:'electronics',color:'light',name:'Velar Electronics',url:'https://velar-electronics.myeasyorders.com/',img:'https://files.easy-orders.net/1795543986425055944.webp'},
  {theme:'velar',cat:'watches',color:'light',name:'Velar Glasses',url:'https://velar-glasses.myeasyorders.com/',bestSeller:true,img:'https://files.easy-orders.net/1795543998686488327.webp'}
];

const THEMES = [
  {id:'nature',label:'Nature'},
  {id:'hype',label:'Hype'},
  {id:'elite',label:'Elite'},
  {id:'phoenix',label:'Phoenix'},
  {id:'pearl',label:'Pearl'},
  {id:'blast',label:'Blast'},
  {id:'volta',label:'Volta'},
  {id:'sharp',label:'Sharp'},
  {id:'prime',label:'Prime'},
  {id:'seven',label:'Seven'},
  {id:'nono',label:'Nono'},
  {id:'convert',label:'Convert'},
  {id:'pure',label:'Pure'},
  {id:'void',label:'Void'},
  {id:'easyfood',label:'Easyfood'},
  {id:'vantage',label:'Vantage'},
  {id:'lines',label:'Lines'},
  {id:'care',label:'Care'},
  {id:'spark',label:'Spark'},
  {id:'outline',label:'Outline'},
  {id:'velar',label:'Velar'}
];


const COLORS = [
  {id:"dark",label:"Dark Mode",dot:"dot-dark"},
  {id:"light",label:"Light Mode",dot:"dot-light"}
];

const CATS = [
  {id:"fashion",label:"Fashion & Clothing"},
  {id:"shoes",label:"Shoes & Bags"},
  {id:"jewelry",label:"Jewelry & Accessories"},
  {id:"watches",label:"Watches & Eyewear"},
  {id:"perfumes",label:"Perfumes"},
  {id:"cosmetics",label:"Cosmetics"},
  {id:"health",label:"Health & Fitness"},
  {id:"electronics",label:"Electronics"},
  {id:"furniture",label:"Furniture & Decor"},
  {id:"kids",label:"Baby & Kids"},
  {id:"toys",label:"Toys & Hobbies"},
  {id:"gifts",label:"Gifts & Handmade"},
  {id:"pets",label:"Pet Supplies"},
  {id:"garden",label:"Garden & Outdoor"},
  {id:"books",label:"Books"},
  {id:"kitchen",label:"Home & Kitchen"},
  {id:"food",label:"Food & Beverages"},
  {id:"automotive",label:"Automotive & Accessories"},
  {id:"digital",label:"Digital Products"},
  {id:"tools",label:"Tools & Equipment"},
  {id:"general",label:"General Store"}
];

const FEATURES = [
  {id:"before-after-slider",label:"Before/After Slider",themes:"all"},
  {id:"card-swipe-carousel",label:"Card Swipe Carousel",themes:["seven"]},
  {id:"shop-the-look",label:"Shop the look",themes:"all"},
  {id:"newsletter",label:"Newsletter",themes:"all"},
  {id:"review-product",label:"Review — product",themes:["hype","convert","pure","void","easyfood","vantage","lines"]},
  {id:"slider-reviews",label:"Slider reviews",themes:["hype","convert","pure","void","easyfood","vantage","lines"]},
  {id:"shop-by-age",label:"Shop by Age",themes:["blast"]},
  {id:"scroll-transition-v1",label:"Scroll Transition V1",themes:["volta"]},
  {id:"multi-category-products",label:"Multi category products",themes:["prime"]},
  {id:"about-us-showcase",label:"About us showcase",themes:["nono"]},
  {id:"favorites-of-season",label:"Favorites of the Season",themes:["nono"]},
  {id:"featured-marquee",label:"Featured in marquee",themes:["nono"]},
  {id:"values-showcase",label:"Our values showcase",themes:["nono"]},
  {id:"loved-by-community",label:"Loved by our community",themes:["nono"]},
  {id:"video-banner",label:"Video Banner",themes:"all"}
];

const SORT_OPTIONS = [
  {id:"az",label:"A to Z"},
  {id:"bestseller",label:"Best Seller"},
  {id:"newest",label:"Newest"},
  {id:"oldest",label:"Oldest"}
];

function cardHasCategory(card,id) {
  return Array.isArray(card.cat)
    ? card.cat.includes(id)
    : card.cat === id;
}

function cardMatchesFeature(card,featureId) {
  const feature = FEATURES.find(f => f.id === featureId);
  if (!feature) return false;
  if (feature.themes === "all") return true;
  return feature.themes.includes(card.theme);
}


function buildMobileSortHTML() {
  return SORT_OPTIONS
    .map(function (option) {
      return `
        <label class="mobile-theme-option">
          <input
            type="radio"
            name="mobile-sort"
            value="${option.id}"
            ${option.id === sortOrder ? "checked" : ""}
            onchange="handleMobileSort(this.value)"
          >

          <span class="mobile-theme-radio"></span>
          <span>${option.label}</span>
        </label>
      `;
    })
    .join("");
}

function renderMobileSort() {
  const container =
    document.getElementById("mobile-theme-options");

  if (container) {
    container.innerHTML = buildMobileSortHTML();
  }
}

function syncSortControls() {
  const desktopSelect =
    document.getElementById("theme-sort");

  if (desktopSelect) {
    desktopSelect.value = sortOrder;
  }

  document
    .querySelectorAll('input[name="mobile-sort"]')
    .forEach(function (radio) {
      radio.checked = radio.value === sortOrder;
    });
}

function buildFilterHTML(prefix) {
  return [
    makeSection(prefix, "th", "Theme", THEMES, false),
    makeSection(prefix, "col", "Color", COLORS, true),
    makeSection(prefix, "c", "Category", CATS, false),
    makeSection(prefix, "f", "Features", FEATURES, false)
  ].join("");
}

function makeSection(prefix, key, title, items, isColor) {
  let html = `
    <section class="filter-section">
      <div
        class="filter-section-header"
        role="button"
        tabindex="0"
        onclick="toggleSection(this)"
        onkeydown="handleSectionKey(event, this)"
      >
        <span class="label">
          ${title}
          <span class="count" id="hcount-${prefix}${key}">
            (${items.length})
          </span>
        </span>

        <span class="arrow" aria-hidden="true"></span>
      </div>

      <div class="filter-body open">
        <div class="filter-body-inner">
  `;

  const otherPrefix = prefix === "s-" ? "p-" : "s-";

  items.forEach(function (item) {
    html += `
      <div
        class="filter-option"
        id="opt-${prefix}${key}-${item.id}"
      >
        <input
          type="checkbox"
          id="${prefix}${key}-${item.id}"
          onchange="handleFilterChange(
            this,
            '${otherPrefix}${key}-${item.id}'
          )"
        >

        <span
          class="box"
          onclick="toggleCheckbox('${prefix}${key}-${item.id}')"
        ></span>

        <label for="${prefix}${key}-${item.id}">
          <span class="option-name">
            ${isColor
              ? `<span class="color-dot ${item.dot}"></span>`
              : ""
            }
            <span>${item.label}</span>
          </span>

          <span
            class="option-count"
            id="cnt-${prefix}${key}-${item.id}"
          >
            (0)
          </span>
        </label>
      </div>
    `;
  });

  html += `
        </div>
      </div>
    </section>
  `;

  return html;
}

document.getElementById("sidebar-filters").innerHTML =
  buildFilterHTML("s-");

document.getElementById("popup-filters").innerHTML =
  buildFilterHTML("p-");

renderMobileSort();

function toggleCheckbox(id) {
  const checkbox = document.getElementById(id);

  if (!checkbox || checkbox.disabled) {
    return;
  }

  checkbox.checked = !checkbox.checked;
  checkbox.dispatchEvent(new Event("change", { bubbles: true }));
}

function toggleSection(header) {
  const section = header.closest(".filter-section");
  const body = section.querySelector(".filter-body");
  const arrow = section.querySelector(".arrow");
  const willOpen = !body.classList.contains("open");

  body.classList.toggle("open", willOpen);
  arrow.classList.toggle("closed", !willOpen);
}

function handleSectionKey(event, header) {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    toggleSection(header);
  }
}

function handleFilterChange(sourceCheckbox, pairedId) {
  const pairedCheckbox = document.getElementById(pairedId);

  if (pairedCheckbox) {
    pairedCheckbox.checked = sourceCheckbox.checked;
  }

  applyFilters();
}

function getActive(key, list) {
  return list
    .map(function (item) {
      return item.id;
    })
    .filter(function (id) {
      return Boolean(
        document.getElementById("s-" + key + "-" + id)?.checked ||
        document.getElementById("p-" + key + "-" + id)?.checked
      );
    });
}

function getLabelById(list, id) {
  const item = list.find(function (entry) {
    return entry.id === id;
  });

  return item ? item.label : id;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function handleSort(value) {
  sortOrder = value;
  syncSortControls();
  currentPage = 1;
  applyFilters();
}

function handleMobileSort(value) {
  sortOrder = value;
  syncSortControls();
  currentPage = 1;
  applyFilters();
}

function sortCards(cards) {
  if (sortOrder === "newest") {
    return [...cards].reverse();
  }

  if (sortOrder === "az") {
    return [...cards].sort(function (a, b) {
      return a.name.localeCompare(b.name);
    });
  }

  if (sortOrder === "bestseller") {
    return cards.filter(function (card) {
      return Boolean(card.bestSeller);
    });
  }

  return cards;
}

function resetAllFilters() {
  headerSearchQuery = "";

  const headerSearchInput =
    document.getElementById("bl-header-search");

  if (headerSearchInput) {
    headerSearchInput.value = "";
  }

  const searchPanel =
    document.getElementById("blSearchPanel");

  if (searchPanel) {
    searchPanel.classList.remove("open");
  }

  document
    .querySelectorAll('.filter-option input[type="checkbox"]')
    .forEach(function (checkbox) {
      checkbox.checked = false;
    });

  applyFilters();
}

function removeFilter(type, id) {
  if (type === "search") {
    clearHeaderSearch(true);
    return;
  }

  const sidebarCheckbox =
    document.getElementById("s-" + type + "-" + id);

  const popupCheckbox =
    document.getElementById("p-" + type + "-" + id);

  if (sidebarCheckbox) {
    sidebarCheckbox.checked = false;
  }

  if (popupCheckbox) {
    popupCheckbox.checked = false;
  }

  applyFilters();
}

function renderActiveFilters(activeThemes, activeColors, activeCategories, activeFeatures) {
  const box = document.getElementById("active-filters");
  const chips = [];

  /* إظهار النص المكتوب في بحث الهيدر داخل Filtered by */
  if (headerSearchQuery) {
    chips.push(`
      <span class="filter-chip">
        ${escapeHtml(headerSearchQuery)}
        <button
          type="button"
          aria-label="Remove search filter"
          onclick="removeFilter('search', '')"
        >
          ×
        </button>
      </span>
    `);
  }

  activeThemes.forEach(function (id) {
    chips.push(`
      <span class="filter-chip">
        ${escapeHtml(getLabelById(THEMES, id))}
        <button
          type="button"
          aria-label="Remove theme filter"
          onclick="removeFilter('th', '${id}')"
        >
          ×
        </button>
      </span>
    `);
  });

  activeColors.forEach(function (id) {
    chips.push(`
      <span class="filter-chip">
        ${escapeHtml(getLabelById(COLORS, id))}
        <button
          type="button"
          aria-label="Remove color filter"
          onclick="removeFilter('col', '${id}')"
        >
          ×
        </button>
      </span>
    `);
  });

  activeCategories.forEach(function (id) {
    chips.push(`
      <span class="filter-chip">
        ${escapeHtml(getLabelById(CATS, id))}
        <button
          type="button"
          aria-label="Remove industry filter"
          onclick="removeFilter('c', '${id}')"
        >
          ×
        </button>
      </span>
    `);
  });

  activeFeatures.forEach(function (id) {
    chips.push(`
      <span class="filter-chip">
        ${escapeHtml(getLabelById(FEATURES, id))}
        <button
          type="button"
          aria-label="Remove feature filter"
          onclick="removeFilter('f', '${id}')"
        >
          ×
        </button>
      </span>
    `);
  });

  if (chips.length === 0) {
    box.classList.remove("visible");
    box.innerHTML = "";
    return;
  }

  box.classList.add("visible");
  box.innerHTML = `
    <span class="active-filters-label">Filtered by:</span>
    ${chips.join("")}
    <button
      type="button"
      class="clear-filters-btn"
      onclick="resetAllFilters()"
    >
      Clear all
    </button>
  `;
}

function countMatches(dimension, id, activeThemes, activeColors, activeCategories, activeFeatures) {
  return ALL_CARDS.filter(function (card) {
    const themeMatches =
      dimension === "theme"
        ? card.theme === id
        : activeThemes.length === 0 ||
          activeThemes.includes(card.theme);

    const colorMatches =
      dimension === "color"
        ? card.color === id
        : activeColors.length === 0 ||
          activeColors.includes(card.color);

    const categoryMatches =
      dimension === "category"
        ? cardHasCategory(card, id)
        : activeCategories.length === 0 ||
          activeCategories.some(function (cid) {
            return cardHasCategory(card, cid);
          });

    const featureMatches =
      dimension === "feature"
        ? cardMatchesFeature(card, id)
        : activeFeatures.length === 0 ||
          activeFeatures.some(function (fid) {
            return cardMatchesFeature(card, fid);
          });

    return themeMatches && colorMatches && categoryMatches && featureMatches;
  }).length;
}

function setCount(key, id, number) {
  const sidebarCount =
    document.getElementById("cnt-s-" + key + "-" + id);

  const popupCount =
    document.getElementById("cnt-p-" + key + "-" + id);

  const sidebarOption =
    document.getElementById("opt-s-" + key + "-" + id);

  const popupOption =
    document.getElementById("opt-p-" + key + "-" + id);

  const sidebarCheckbox =
    document.getElementById("s-" + key + "-" + id);

  const popupCheckbox =
    document.getElementById("p-" + key + "-" + id);

  if (sidebarCount) {
    sidebarCount.textContent = "(" + number + ")";
  }

  if (popupCount) {
    popupCount.textContent = "(" + number + ")";
  }

  const sidebarChecked = Boolean(sidebarCheckbox?.checked);
  const popupChecked = Boolean(popupCheckbox?.checked);
  const isZero = number === 0;

  const hideSidebar =
    key === "c" && isZero && !sidebarChecked;

  const hidePopup =
    key === "c" && isZero && !popupChecked;

  const disableSidebarStyle =
    key !== "c" && isZero && !sidebarChecked;

  const disablePopupStyle =
    key !== "c" && isZero && !popupChecked;

  sidebarOption?.classList.toggle("zero-count", hideSidebar);
  popupOption?.classList.toggle("zero-count", hidePopup);

  sidebarOption?.classList.toggle(
    "disabled-option",
    disableSidebarStyle
  );

  popupOption?.classList.toggle(
    "disabled-option",
    disablePopupStyle
  );

  if (sidebarCheckbox) {
    sidebarCheckbox.disabled = isZero && !sidebarChecked;
  }

  if (popupCheckbox) {
    popupCheckbox.disabled = isZero && !popupChecked;
  }
}

function setHeaderCount(key, number) {
  const sidebarHeader =
    document.getElementById("hcount-s-" + key);

  const popupHeader =
    document.getElementById("hcount-p-" + key);

  if (sidebarHeader) {
    sidebarHeader.textContent = "(" + number + ")";
  }

  if (popupHeader) {
    popupHeader.textContent = "(" + number + ")";
  }
}

function updateCounts(activeThemes, activeColors, activeCategories, activeFeatures) {
  let visibleThemes = 0;
  let visibleColors = 0;
  let visibleCategories = 0;
  let visibleFeatures = 0;

  THEMES.forEach(function (theme) {
    const number = countMatches(
      "theme",
      theme.id,
      activeThemes,
      activeColors,
      activeCategories,
      activeFeatures
    );

    setCount("th", theme.id, number);

    if (number > 0 || activeThemes.includes(theme.id)) {
      visibleThemes += 1;
    }
  });

  COLORS.forEach(function (color) {
    const number = countMatches(
      "color",
      color.id,
      activeThemes,
      activeColors,
      activeCategories,
      activeFeatures
    );

    setCount("col", color.id, number);

    if (number > 0 || activeColors.includes(color.id)) {
      visibleColors += 1;
    }
  });

  CATS.forEach(function (category) {
    const number = countMatches(
      "category",
      category.id,
      activeThemes,
      activeColors,
      activeCategories,
      activeFeatures
    );

    setCount("c", category.id, number);

    if (number > 0 || activeCategories.includes(category.id)) {
      visibleCategories += 1;
    }
  });

  FEATURES.forEach(function (feature) {
    const number = countMatches(
      "feature",
      feature.id,
      activeThemes,
      activeColors,
      activeCategories,
      activeFeatures
    );

    setCount("f", feature.id, number);

    if (number > 0 || activeFeatures.includes(feature.id)) {
      visibleFeatures += 1;
    }
  });

  setHeaderCount("th", visibleThemes);
  setHeaderCount("col", visibleColors);
  setHeaderCount("c", visibleCategories);
  setHeaderCount("f", visibleFeatures);
}

function normalizeThemeSearch(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

function clearHeaderSearch(closePanel) {
  headerSearchQuery = "";

  const input =
    document.getElementById("bl-header-search");

  if (input) {
    input.value = "";
  }

  if (closePanel) {
    const panel =
      document.getElementById("blSearchPanel");

    if (panel) {
      panel.classList.remove("open");
    }
  }

  applyFilters();
}

function handleSearch(inputEl) {
  headerSearchQuery = normalizeThemeSearch(
    inputEl ? inputEl.value : ""
  );

  applyFilters();
}

function applyFilters() {
  const activeThemes = getActive("th", THEMES);
  const activeColors = getActive("col", COLORS);
  const activeCategories = getActive("c", CATS);
  const activeFeatures = getActive("f", FEATURES);

  renderActiveFilters(activeThemes, activeColors, activeCategories, activeFeatures);
  updateCounts(activeThemes, activeColors, activeCategories, activeFeatures);

  filteredCards = ALL_CARDS.filter(function (card) {
    const themeMatches =
      activeThemes.length === 0 ||
      activeThemes.includes(card.theme);

    const colorMatches =
      activeColors.length === 0 ||
      activeColors.includes(card.color);

    const categoryMatches =
      activeCategories.length === 0 ||
      activeCategories.some(function (id) {
        return cardHasCategory(card, id);
      });

    const featureMatches =
      activeFeatures.length === 0 ||
      activeFeatures.some(function (fid) {
        return cardMatchesFeature(card, fid);
      });

    const searchableText = normalizeThemeSearch([
      card.name,
      card.theme,
      Array.isArray(card.cat) ? card.cat.join(" ") : card.cat,
      card.color
    ].join(" "));

    const searchMatches =
      headerSearchQuery === "" ||
      headerSearchQuery
        .split(" ")
        .filter(Boolean)
        .every(function (word) {
          return searchableText.includes(word);
        });

    return (
      themeMatches &&
      colorMatches &&
      categoryMatches &&
      featureMatches &&
      searchMatches
    );
  });

  filteredCards = sortCards(filteredCards);

  currentPage = 1;
  renderPage(false);
}

function renderPage(shouldScroll) {
  const grid = document.getElementById("grid");
  const countLabel = document.getElementById("count-label");
  const total = filteredCards.length;
  const totalPages = Math.max(
    1,
    Math.ceil(total / PER_PAGE)
  );

  if (currentPage > totalPages) {
    currentPage = totalPages;
  }

  const startIndex = (currentPage - 1) * PER_PAGE;
  const pageCards = filteredCards.slice(
    startIndex,
    startIndex + PER_PAGE
  );

  if (total === 0) {
    countLabel.textContent = "0 themes";
  } else {
    const first = startIndex + 1;
    const last = Math.min(startIndex + PER_PAGE, total);

    countLabel.textContent =
      first +
      "-" +
      last +
      " of " +
      total +
      " Demo" +
      (total === 1 ? "" : "s");
  }

  if (pageCards.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        No themes found.
      </div>
    `;
  } else {
    grid.innerHTML = pageCards
      .map(function (card) {
        return `
          <article class="card">
            <div class="card-img-wrap">
              <a
                href="${card.url}"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open ${escapeHtml(card.name)}"
              >
                <img
                  class="card-img"
                  src="${card.img}"
                  alt="${escapeHtml(card.name)}"
                  loading="lazy"
                >
              </a>
            </div>

            <div class="card-info">
              <span class="card-name">
                ${escapeHtml(card.name)}
              </span>

              <span class="badge-new">New</span>
            </div>
          </article>
        `;
      })
      .join("");
  }

  renderPagination(totalPages);

  if (shouldScroll) {
    document
      .querySelector(".themes-page")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function renderPagination(totalPages) {
  const pagination =
    document.getElementById("pagination");

  if (totalPages <= 1) {
    pagination.innerHTML = "";
    return;
  }

  let html = `
    <button
      type="button"
      class="page-btn"
      aria-label="Previous page"
      onclick="goPage(${currentPage - 1})"
      ${currentPage === 1 ? "disabled" : ""}
    >
      &#8249;
    </button>
  `;

  for (let page = 1; page <= totalPages; page += 1) {
    const shouldShow =
      page === 1 ||
      page === totalPages ||
      (
        page >= currentPage - 1 &&
        page <= currentPage + 1
      );

    if (shouldShow) {
      html += `
        <button
          type="button"
          class="page-btn ${page === currentPage ? "active" : ""}"
          onclick="goPage(${page})"
        >
          ${page}
        </button>
      `;
    } else if (
      page === currentPage - 2 ||
      page === currentPage + 2
    ) {
      html += `
        <span class="pagination-ellipsis">…</span>
      `;
    }
  }

  html += `
    <button
      type="button"
      class="page-btn"
      aria-label="Next page"
      onclick="goPage(${currentPage + 1})"
      ${currentPage === totalPages ? "disabled" : ""}
    >
      &#8250;
    </button>
  `;

  pagination.innerHTML = html;
}

function goPage(page) {
  const totalPages = Math.max(
    1,
    Math.ceil(filteredCards.length / PER_PAGE)
  );

  if (
    page < 1 ||
    page > totalPages ||
    page === currentPage
  ) {
    return;
  }

  currentPage = page;
  renderPage(true);
}

function openPopup() {
  const popup = document.getElementById("popup");

  syncSortControls();
  popup.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closePopup() {
  const popup = document.getElementById("popup");

  popup.classList.remove("open");
  document.body.style.overflow = "";
}

function handleOverlayClick(event) {
  if (event.target.id === "popup") {
    closePopup();
  }
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closePopup();
  }
});

let resizeTimer = null;

window.addEventListener("resize", function () {
  if (resizeTimer) {
    clearTimeout(resizeTimer);
  }

  resizeTimer = setTimeout(function () {
    const newPerPage = getPerPage();

    if (newPerPage !== PER_PAGE) {
      PER_PAGE = newPerPage;
      currentPage = 1;
      renderPage(false);
    }
  }, 200);
});

filteredCards = sortCards([...ALL_CARDS]);
syncSortControls();
updateCounts([], [], [], []);
renderPage(false);
