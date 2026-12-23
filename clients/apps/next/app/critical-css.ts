/**
 * Inlined document-shell CSS. The source stylesheets were tiny but each added
 * a render-blocking request before first paint, so they live in <head> instead.
 * Rule order matches the previous import order: Tamagui reset, fonts, then the
 * landing-only neutral-text contrast corrections.
 *
 * `accent8` is the brand primary (#f59e0b) and must not be overridden here;
 * darkening it changed the hero/section accent headings away from primary.
 * Landing text instead opts into `$accent10` at the component level so both
 * themes pass 4.5:1 contrast without touching the primary token.
 */
export const criticalCss = `
body,#root,#__next{display:flex;flex-direction:column;min-height:100vh;min-width:calc(100vw - (100vw - 100%));margin:0}
*{box-sizing:border-box}a{color:inherit}h1,h2,h3,h4,h5,h6{margin:0;padding:0}
li,select,input,button,[role=slider],[role=listbox]{outline:none}.is_Fieldset{all:unset}
p,input,textarea,button,ul,ol,li,pre,dialog{all:unset;box-sizing:border-box}
a.is_Button,.is_Anchor:has(.is_Button){text-decoration:none}
@font-face{font-family:"YouTubeSans";src:url("/fonts/YouTubeSansLight.otf") format("opentype");font-weight:300;font-style:normal;font-display:swap}
@font-face{font-family:"YouTubeSans";src:url("/fonts/YouTubeSansRegular.otf") format("opentype");font-weight:400;font-style:normal;font-display:swap}
@font-face{font-family:"YouTubeSans";src:url("/fonts/YouTubeSansMedium.otf") format("opentype");font-weight:500;font-style:normal;font-display:swap}
@font-face{font-family:"YouTubeSans";src:url("/fonts/YouTubeSansSemibold.otf") format("opentype");font-weight:600;font-style:normal;font-display:swap}
@font-face{font-family:"YouTubeSans";src:url("/fonts/YouTubeSansBold.otf") format("opentype");font-weight:700;font-style:normal;font-display:swap}
@font-face{font-family:"YouTubeSans";src:url("/fonts/YouTubeSansExtrabold.otf") format("opentype");font-weight:800;font-style:normal;font-display:swap}
@font-face{font-family:"YouTubeSans";src:url("/fonts/YouTubeSansBlack.otf") format("opentype");font-weight:900;font-style:normal;font-display:swap}
body{font-family:"YouTubeSans",system-ui,sans-serif;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom);padding-left:env(safe-area-inset-left);padding-right:env(safe-area-inset-right)}
.landing-aa ._col-color7{color:#666!important}.landing-aa ._col-color6{color:#6f6f6f!important}.landing-aa ._col-gray8{color:#666!important}
.landing-aa ._col-47E47635,.landing-aa ._col-green10{color:#166534!important}
html:has(.landing-aa) body,html:has(.landing-aa) body *{font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif!important} a{text-decoration:none !important}
`
