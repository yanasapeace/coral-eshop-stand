// The real product Vue drawer is shared; its product-info variant receives
// type=certificates through the existing host attributes, without a second modal.
(function () {
  if (!window.ProductTop || window.ProductTop.__drawerTypes) return;
  const PT=window.ProductTop;
  PT.__drawerTypes=true;
  const originalBind=PT.bind;
  PT.bind=function(root,data){
    if(originalBind)originalBind(root);
    const node=(root?.matches?.('[data-info-mount]')?root:null)||root?.querySelector?.('[data-info-mount]');
    if(!node)return;
    node.__infoContext=null;
    const type=data?.infoType||node.dataset.infoType||'';
    node.dataset.infoType=type;
    const cert=window.ProductInfo?.certificates;if(!cert)return;
    node.dataset.infoHtml=cert.render(data.info||cert.data);

    node.dataset.infoTitle=data.infoTitle||cert.data.title;
    node.__infoTitle=data.infoTitle||cert.data.title;
    node.__infoData=data.info||cert.data;
    // Catalog requests have their own infoHtml. The product page fills the real
    // Vue sheet on catalog:info-open from __infoData and type=certificates.
    node.__infoContext={type,title:node.dataset.infoTitle,label:'Certificates'};
  };
})();