async function init() {

       const response = await fetch("applications.json", { cache: "no-cache" });
    if (!response.ok) throw new Error("Cannot load application configuration");
    const defaults = (await response.json()).map(a => [a.name, a.description, a.url, a.icon]);

    // Load saved applications and migrate old domain names.
    let apps;
    try {
        apps=JSON.parse(localStorage.getItem('gonzo-apps'))||defaults
    }catch {
        apps=defaults
    }apps=apps.map(a=> {
        if(typeof a[2]==='string')a[2]=a[2].replace(/^((?:https?:\/\/)(?:[a-z0-9-]+\.)?)gonzo\.uk(?=[:/?#]|$)/i,'$1gonzouk.uk');
        return a
    });
    try { localStorage.setItem('gonzo-apps', JSON.stringify(apps)); } catch {}
    const $=id=>document.getElementById(id);
    let editing=-1;
    function valid(u) {
        try {
            return ['http:','https:'].includes(new URL(u).protocol)
        }catch {
            return false
        }
    }function save() {
        try { localStorage.setItem('gonzo-apps', JSON.stringify(apps)); } catch {}
        render()
    }function el(tag,text,cls) {
        const e=document.createElement(tag);
        e.textContent=text;
        if(cls)e.className=cls;
        return e
    }
    // Draw application cards.
    function render() {
        const g=$('grid');
        g.replaceChildren();
        apps.forEach((a,i)=> {
            if(!a.slice(0,2).join(' ').toLowerCase().includes($('search').value.toLowerCase()))return;
            const t=el('article','','tile'),top=el('div','','top');
            top.append(el('span',a[3]||'◆','symbol'),el('span',valid(a[2])?'Link configured':'Not configured','muted'));
            t.append(top,el('h2',a[0]),el('p',a[1]));
            if(valid(a[2])) {
                const l=el('a','Launch application ↗','launch');
                l.href=a[2];
                l.target='_blank';
                l.rel='noopener noreferrer';
                t.append(l)
            }else {
                const b=el('button','Configure application');
                b.onclick=()=>edit(i);
                t.append(b)
            }const actions=el('div','','actions'),e=el('button','Edit'),d=el('button','Remove');
            e.onclick=()=>edit(i);
            d.onclick=()=> {
                if(confirm('Remove '+a[0]+'?')) {
                    apps.splice(i,1);
                    save()
                }
            };
            actions.append(e,d);
            t.append(actions);
            g.append(t)
        })
    }
    // Open the application editor.
    function edit(i) {
        editing=i;
        const a=apps[i]||['','','','◆'];
        ['name','desc','url','symbol'].forEach((k,j)=>$(k).value=a[j]);
        $('heading').textContent=i<0?'Add application':'Edit application';
        $('editor').showModal()
    }$('add').onclick=()=>edit(-1);
    $('cancel').onclick=()=>$('editor').close();
    $('search').oninput=render;
    $('form').onsubmit=e=> {
        e.preventDefault();
        const a=['name','desc','url','symbol'].map(k=>$(k).value.trim());
        if(a[2]&&!valid(a[2])) {
            alert('Use an HTTP or HTTPS URL');
            return
        }if(editing<0)apps.push(a);
        else apps[editing]=a;
        save();
        $('editor').close()
    };

    // Update the clock.
    function tick() {
        $('clock').textContent=new Date().toLocaleString('en-GB', {
            weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',second:'2-digit'
        })
    }tick();
    setInterval(tick,1000);
    render();
  
}
init().catch(error => { document.getElementById("grid").textContent = "Unable to load applications. Check applications.json and serve through GitHub Pages."; console.error(error); });
