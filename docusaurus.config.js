const repository = process.env.GITHUB_REPOSITORY || 'soullees90-jpg/hct-unity-lab';
const [owner, repo] = repository.split('/');
module.exports = {
  title: 'HCT Unity Lab',
  tagline: '건설 시뮬레이션 실습',
  url: process.env.SITE_ORIGIN || (owner ? 'https://' + owner.toLowerCase() + '.github.io' : 'http://localhost:3000'),
  baseUrl: process.env.SITE_BASE || (repo && repo.toLowerCase() !== owner.toLowerCase()+'.github.io' ? '/' + repo + '/' : '/'),
  trailingSlash: true,
  onBrokenLinks: 'throw',
  i18n: {defaultLocale:'ko',locales:['ko']},
  presets: [['classic', {
    docs: {routeBasePath:'guide',sidebarPath:require.resolve('./sidebars.js')},
    blog:false, theme:{customCss:require.resolve('./src/css/custom.css')}
  }]],
  themeConfig: {
    colorMode: {defaultMode:'light',disableSwitch:true,respectPrefersColorScheme:false},
    navbar: {title:'HCT Unity Lab',items:[{to:'/',label:'실습 홈',position:'right'},{to:'/guide/hoist/start/',label:'실습 가이드',position:'right'}]},
    docs:{sidebar:{hideable:false}}
  }
};
