const repository = process.env.GITHUB_REPOSITORY || 'soullees90-jpg/hct-unity-lab';
const [owner, repo] = repository.split('/');
module.exports = {
  title: 'HCT Unity Lab',
  tagline: '건설 장비와 휴머노이드 강화학습',
  url: process.env.SITE_ORIGIN || (owner ? 'https://' + owner.toLowerCase() + '.github.io' : 'http://localhost:3000'),
  baseUrl: process.env.SITE_BASE || (repo && repo.toLowerCase() !== owner.toLowerCase()+'.github.io' ? '/' + repo + '/' : '/'),
  favicon:'img/hct.svg',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  i18n: {defaultLocale:'ko',locales:['ko']},
  presets: [['classic', {
    docs: {routeBasePath:'guide',sidebarPath:require.resolve('./sidebars.js')},
    blog:false, theme:{customCss:require.resolve('./src/css/custom.css')}
  }]],
  themeConfig: {
    colorMode: {defaultMode:'light',disableSwitch:true,respectPrefersColorScheme:false},
    navbar: {title:'HCT Unity Lab',items:[{to:'/',activeBaseRegex:'^(?!.*(/guide/|/g1/)).*$',label:'실습 홈',position:'right'},{to:'/guide/rl/scenario/',activeBasePath:'/guide/rl/',label:'터파기 실습',position:'right'},{to:'/g1/',activeBaseRegex:'/g1/',label:'G1 검측 실습',position:'right'}]},
    prism:{additionalLanguages:['csharp','yaml','bash']},
    docs:{sidebar:{hideable:false}}
  }
};
