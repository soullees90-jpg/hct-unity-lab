const repository = process.env.GITHUB_REPOSITORY || 'soullees90-jpg/hct-unity-lab';
const [owner, repo] = repository.split('/');
module.exports = {
  title: 'HCT Unity Lab',
  tagline: '굴삭기와 덤프트럭의 협력 강화학습',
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
    navbar: {title:'HCT Unity Lab',items:[{to:'/',label:'실습 홈',position:'right'},{to:'/guide/rl/scenario/',activeBasePath:'/guide/rl/',label:'실습 가이드',position:'right'},{to:'/#files',activeBaseRegex:'^$',label:'실습 자료',position:'right'}]},
    prism:{additionalLanguages:['csharp','yaml','bash']},
    docs:{sidebar:{hideable:false}}
  }
};
