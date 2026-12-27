const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
hexo.extend.helper.register('bi',function(en,cn){
 if(!cn||cn===en)return esc(en);
 return '<span class="en">'+esc(en)+'</span><span class="cn">'+esc(cn)+'</span>'
});
hexo.extend.helper.register('bodyCN',function(s){
 return hexo.render.renderSync({text:String(s),engine:'md'})
});
