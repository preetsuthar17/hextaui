const heroRevealStorageKey = "hextaui-hero-revealed"

const heroRevealScript = `try{var d=document.documentElement;if(new URLSearchParams(location.search).get("utm_source")==="ui.shadcn.com")d.dataset.from="shadcn";else if(!sessionStorage.getItem("${heroRevealStorageKey}")){sessionStorage.setItem("${heroRevealStorageKey}","1");d.dataset.heroReveal="";setTimeout(function(){delete d.dataset.heroReveal},3200)}}catch(e){}`

export { heroRevealScript }
