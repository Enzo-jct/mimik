window.SCENE = ({ calme }) => {
  const SHA = "pagefaultgames/pokerogue-assets@df4219a3db8f07ad3b4cba88c55e208b2f2b148e/", PR = "https://cdn.jsdelivr.net/gh/" + SHA, PR2 = "https://raw.githubusercontent.com/" + SHA.replace("@", "/");
  const ALIAS = { unown: "201-a", burmy: "412-plant", wormadam: "413-plant", cherrim: "421-overcast", shellos: "422-west", gastrodon: "423-west", giratina: "487-altered", shaymin: "492-land", arceus: "493-normal", basculin: "550-red-striped", basculinwhitestriped: "902", deerling: "585-spring", sawsbuck: "586-spring", tornadus: "641-incarnate", thundurus: "642-incarnate", landorus: "645-incarnate", enamorus: "905-incarnate", keldeo: "647-ordinary", meloetta: "648-aria", greninjabond: "2658", greninjaash: "2658-ash", vivillon: "666-meadow", vivillonpokeball: "666-poke-ball", flabebe: "669-red", floette: "670-red", floetteeternal: "2670", floettemega: "2670-mega", florges: "671-red", meowsticf: "678-female", meowsticmmega: "678-mega", meowsticfmega: "678-mega", pumpkaboosuper: "710-jumbo", gourgeistsuper: "711-jumbo", xerneas: "716-active", oricoriopompom: "741-pompom", oricoriopau: "741-pau", mimikyu: "778-disguised", mimikyutotem: "778-disguised", mimikyubusted: "778-busted", mimikyubustedtotem: "778-busted", magearnaoriginalmega: "801-mega-original", toxtricitylowkey: "849-lowkey", eiscuenoice: "875-no-ice", indeedeef: "876-female", basculegionf: "902-female", oinkolognef: "916-female", dudunsparce: "982", maushold: "925-four", squawkabilly: "931-green-plumage", palafin: "964-zero", tatsugiri: "978-curly", tatsugiricurlymega: "978-mega-curly", tatsugiridroopymega: "978-mega-droopy", tatsugiristretchymega: "978-mega-stretchy", koraidon: "1007-apex-build", miraidon: "1008-ultimate-mode", poltchageist: "1012-counterfeit", poltchageistartisan: "1012-counterfeit", sinistcha: "1013-unremarkable", sinistchamasterpiece: "1013-unremarkable", ogerpon: "1017-teal-mask", taurospaldeacombat: "8128", taurospaldeablaze: "8128-blaze", taurospaldeaaqua: "8128-aqua", ursalunabloodmoon: "8901", darmanitangalar: "4555", darmanitangalarzen: "4555-zen", pichuspikyeared: "172-spiky", urshifugmax: "892-gigantamax-single", urshifurapidstrikegmax: "892-gigantamax-rapid", eeveestarter: "133-partner", pikachustarter: "25-partner", pikachurockstar: "25-cool-cosplay", pikachubelle: "25-beauty-cosplay", pikachupopstar: "25-cute-cosplay", pikachuphd: "25-smart-cosplay", pikachulibre: "25-tough-cosplay", rockruffdusk: "744", toxtricitylowkeygmax: "849-gigantamax", sinisteaantique: "854", polteageistantique: "855", pikachuoriginal: "25", pikachuhoenn: "25", pikachusinnoh: "25", pikachuunova: "25", pikachukalos: "25", pikachualola: "25", pikachuworld: "25" };
  const REG = { alola: 2e3, galar: 4e3, hisui: 6e3, paldea: 8e3 }, EXP = new Set("2019 2020 2027 2028 2052 4052 2053 6058 6059 2074 2075 2076 4077 4078 4079 4080 6100 6101 2103 2105 4110 115-mega 8128-blaze 8128-aqua 4144 4145 4146 181-mega 4199 6215 4222 4263 4264 384-mega 483-origin 484-origin 6503 6549 4554 4555 4562 6570 6571 6628 661 662 663 664 665 666-meadow 666-icy-snow 666-polar 666-tundra 666-continental 666-garden 666-elegant 666-modern 666-marine 666-archipelago 666-high-plains 666-sandstorm 666-river 666-monsoon 666-savanna 666-sun 666-ocean 666-jungle 666-fancy 666-poke-ball 669-red 670-red 671-red 673 676 682 683 684 685 696 697 699 702 704 705 6705 706 6706 712 713 6713 715 716-active 720 720-unbound 722 723 724 6724 728 729 730 731 732 733 734 735 736 737 738 741 741-pompom 741-pau 741-sensu 742 743 744 745 745-midnight 745-dusk 747 748 751 752 755 756 757 761 762 763 765 771 772 773 773-bug 773-dark 773-dragon 773-electric 773-fairy 773-fighting 773-fire 773-flying 773-ghost 773-grass 773-ground 773-ice 773-poison 773-psychic 773-rock 773-steel 773-water 774 774-orange 774-yellow 774-green 774-blue 774-indigo 774-violet 774-meteor 776 779 789 790 791 792 793 796 797 798 800 800-dusk-mane 800-dawn-wings 800-ultra 803 804 808 809 810 811 812 816 817 818 821 822 823 824 825 826 829 830 831 832 833 834 835 836 845 845-gulping 845-gorging 850 851 852 853 854 855 856 857 858 859 860 861 862 863 864 867 868 869 872 873 876 876-female 877 877-hangry 878 879 880 881 882 883 885 886 887 888 888-crowned 889 889-crowned 891 892 892-rapid-strike 893 894 895 896 897 898 898-ice 898-shadow 900 901 903 919 920 924 925-four 938 939 940 941 942 943 944 945 948 949 962 963 964-zero 964-hero 967 968 973 974 975 981 982 982-three-segment 983 989 993 994 1006".split(" "));
  const cle = s => {
    if (ALIAS[s.id]) return ALIAS[s.id];
    if (s.num === 1017 && s.forme) return "1017-" + s.forme.toLowerCase().replace(/(-tera)?$/, "-mask$1");
    if (s.num === 931 && s.forme) return "931-" + s.forme.toLowerCase() + "-plumage";
    const f = s.forme.toLowerCase().replace(/%/g, "").replace(/[^a-z0-9]+/g, "-").replace(/-?totem$/, "").replace("gmax", "gigantamax"), r = REG[f.split("-")[0]];
    return r ? r + s.num + f.replace(/^[a-z]+/, "") : s.num + (f ? "-" + f : "");
  };
  const ime = u => new Promise((ok, non) => { const i = new Image(); i.crossOrigin = "anonymous"; i.onload = () => ok(i); i.onerror = non; i.src = u; });
  const deux = (p, f) => f(PR + p).catch(() => f(PR2 + p));

  const VL = "#version 300 es\nout vec2 v;void main(){vec2 p=vec2(gl_VertexID%2,gl_VertexID/2)*2.;v=vec2(p.x,1.-p.y);gl_Position=vec4(p*2.-1.,0,1);}";
  const FA = "#version 300 es\nprecision highp float;uniform sampler2D T;uniform vec2 n;uniform float a;out vec4 o;void main(){ivec2 p=ivec2(gl_FragCoord.xy),m=ivec2(n)-1;vec4 c=texelFetch(T,p,0);vec3 s=vec3(0);float w=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec4 d=texelFetch(T,clamp(p+ivec2(x,y),ivec2(0),m),0);vec3 e=d.rgb-c.rgb;float k=d.a*(c.a>.5?exp(-dot(e,e)*60.)*(x*y!=0?.5:1.):1.);s+=d.rgb*k;w+=k;}s=w>0.?s/w:c.rgb;s=mix(vec3(dot(s,vec3(.3,.59,.11))),s,a);o=vec4(clamp(mix(s,s*s*(3.-2.*s),(a-1.)*.9),0.,1.),c.a);}";
  const FB = "#version 300 es\nprecision highp float;uniform sampler2D T;uniform vec2 n;uniform float e,q;in vec2 v;out vec4 o;vec4 g(ivec2 p){return texelFetch(T,clamp(p,ivec2(0),ivec2(n)-1),0);}float l(vec3 c){return c.g+.5*(c.r+c.b);}void S(inout vec2 d,inout float k,float w,float a,float b,float c,float f,float h){float x=f-b,y=h-a;d+=vec2(x,y)*w;x=clamp(abs(x)/max(max(abs(f-c),abs(c-b)),1e-4),0.,1.);y=clamp(abs(y)/max(max(abs(h-c),abs(c-a)),1e-4),0.,1.);k+=(x*x+y*y)*w;}void main(){vec2 P=v*n-.5,F=floor(P),r=P-F;ivec2 i=ivec2(F);if(q>.5){vec2 u=clamp((r-.5)*e+.5,0.,1.);vec4 a=g(i),b=g(i+ivec2(1,0)),c=g(i+ivec2(0,1)),d=g(i+1);vec4 z=mix(mix(vec4(a.rgb*a.a,a.a),vec4(b.rgb*b.a,b.a),u.x),mix(vec4(c.rgb*c.a,c.a),vec4(d.rgb*d.a,d.a),u.x),u.y);o=z;return;}vec3 b=g(i+ivec2(0,-1)).rgb,c=g(i+ivec2(1,-1)).rgb,E=g(i+ivec2(-1,0)).rgb,f=g(i).rgb,G=g(i+ivec2(1,0)).rgb,h=g(i+ivec2(2,0)).rgb,I=g(i+ivec2(-1,1)).rgb,j=g(i+ivec2(0,1)).rgb,k=g(i+1).rgb,L=g(i+ivec2(2,1)).rgb,N=g(i+ivec2(0,2)).rgb,O=g(i+ivec2(1,2)).rgb;vec2 d=vec2(0);float m=0.;S(d,m,(1.-r.x)*(1.-r.y),l(b),l(E),l(f),l(G),l(j));S(d,m,r.x*(1.-r.y),l(c),l(f),l(G),l(h),l(k));S(d,m,(1.-r.x)*r.y,l(f),l(I),l(j),l(k),l(N));S(d,m,r.x*r.y,l(G),l(j),l(k),l(L),l(O));float R=dot(d,d);d=R<3e-5?vec2(1,0):d*inversesqrt(R);m*=.5;m*=m;vec2 t=vec2(1.+(1./max(abs(d.x),abs(d.y))-1.)*m,1.-.5*m);float lo=.5-.29*m,cl=1./lo,W=0.;vec3 s=vec3(0);vec3 K[12]=vec3[12](b,c,E,f,G,h,I,j,k,L,N,O);vec2 Q[12]=vec2[12](vec2(0,-1),vec2(1,-1),vec2(-1,0),vec2(0,0),vec2(1,0),vec2(2,0),vec2(-1,1),vec2(0,1),vec2(1,1),vec2(2,1),vec2(0,2),vec2(1,2));for(int z=0;z<12;z++){vec2 a=Q[z]-r;a=vec2(dot(a,d),dot(a,vec2(-d.y,d.x)))*t;float y=min(dot(a,a),cl),p=.4*y-1.,w=lo*y-1.;p*=p;w*=w;w*=1.5625*p-.5625;s+=K[z]*w;W+=w;}s=clamp(s/W,min(min(f,G),min(j,k)),max(max(f,G),max(j,k)));float al=0.,sw=0.;for(int y=-2;y<4;y++)for(int x=-2;x<4;x++){vec2 a=vec2(x,y)-r;float w=exp(-dot(a,a)*1.25);al+=g(i+ivec2(x,y)).a*w;sw+=w;}al=smoothstep(.44-.42/e,.44+.42/e,al/sw);o=vec4(s*al,al);}";
  const toile = document.createElement("canvas"), petit = document.createElement("canvas"); let gl = null;
  const lisse = (px, w, h, W, H, net) => {
    if (gl === null) {
      const x = toile.getContext("webgl2", { antialias: false, preserveDrawingBuffer: true }), mk = f => { const p = x.createProgram(); [[x.VERTEX_SHADER, VL], [x.FRAGMENT_SHADER, f]].forEach(([t, z]) => { const o = x.createShader(t); x.shaderSource(o, z); x.compileShader(o); x.attachShader(p, o); }); x.linkProgram(p); return { p, n: x.getUniformLocation(p, "n"), a: x.getUniformLocation(p, "a"), e: x.getUniformLocation(p, "e"), q: x.getUniformLocation(p, "q") }; };
      const tex = () => { const t = x.createTexture(); x.bindTexture(x.TEXTURE_2D, t); [["MIN_FILTER", x.NEAREST], ["MAG_FILTER", x.NEAREST], ["WRAP_S", x.CLAMP_TO_EDGE], ["WRAP_T", x.CLAMP_TO_EDGE]].forEach(([k, v]) => x.texParameteri(x.TEXTURE_2D, x["TEXTURE_" + k], v)); return t; };
      gl = x ? { x, A: mk(FA), B: mk(FB), t: tex(), u: tex(), f: x.createFramebuffer() } : false;
    }
    if (!gl || gl.x.isContextLost()) {
      petit.width = w; petit.height = h; petit.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(px.buffer, px.byteOffset, w * h * 4), w, h), 0, 0);
      return [petit, 0, 0, w, h];
    }
    const { x, A, B, t, u, f } = gl, im = d => x.texImage2D(x.TEXTURE_2D, 0, x.RGBA, w, h, 0, x.RGBA, x.UNSIGNED_BYTE, d);
    if (toile.width < W || toile.height < H) { toile.width = Math.max(toile.width, W); toile.height = Math.max(toile.height, H); }
    x.bindTexture(x.TEXTURE_2D, u); im(null); x.bindTexture(x.TEXTURE_2D, t); im(new Uint8Array(px.buffer, px.byteOffset, w * h * 4));
    x.bindFramebuffer(x.FRAMEBUFFER, f); x.framebufferTexture2D(x.FRAMEBUFFER, x.COLOR_ATTACHMENT0, x.TEXTURE_2D, u, 0);
    x.viewport(0, 0, w, h); x.useProgram(A.p); x.uniform2f(A.n, w, h); x.uniform1f(A.a, 1); if (!net) x.drawArrays(x.TRIANGLES, 0, 3);
    x.bindFramebuffer(x.FRAMEBUFFER, null); if (!net) x.bindTexture(x.TEXTURE_2D, u);
    x.clear(x.COLOR_BUFFER_BIT); x.viewport(0, 0, W, H); x.useProgram(B.p); x.uniform2f(B.n, w, h); x.uniform1f(B.e, W / w); x.uniform1f(B.q, net ? 1 : 0); x.drawArrays(x.TRIANGLES, 0, 3);
    return [toile, 0, toile.height - H, W, H];
  };

  const mmpx = (src, w, h) => {
    const o = new Uint32Array(w * h * 4), g = (x, y) => x < 0 || y < 0 || x >= w || y >= h ? 0 : src[y * w + x], lu = c => ((c & 255) + (c >> 8 & 255) + (c >> 16 & 255) + 1) * (256 - (c >>> 24));
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const A = g(x - 1, y - 1), B = g(x, y - 1), C = g(x + 1, y - 1), D = g(x - 1, y), E = g(x, y), F = g(x + 1, y), G = g(x - 1, y + 1), H = g(x, y + 1), I = g(x + 1, y + 1); let J = E, K = E, L = E, M = E;
      if (A !== E || B !== E || C !== E || D !== E || F !== E || G !== E || H !== E || I !== E) {
        const P = g(x, y - 2), S = g(x, y + 2), Q = g(x - 2, y), R = g(x + 2, y), b = lu(B), d = lu(D), e = lu(E), f = lu(F), k = lu(H);
        if (D === B && D !== H && D !== F && (e >= d || E === A) && (E === A || E === C || E === G) && (e < d || A !== D || E !== P || E !== Q)) J = D;
        if (B === F && B !== D && B !== H && (e >= b || E === C) && (E === A || E === C || E === I) && (e < b || C !== B || E !== P || E !== R)) K = B;
        if (H === D && H !== F && H !== B && (e >= k || E === G) && (E === A || E === G || E === I) && (e < k || G !== H || E !== S || E !== Q)) L = H;
        if (F === H && F !== B && F !== D && (e >= f || E === I) && (E === C || E === G || E === I) && (e < f || I !== H || E !== R || E !== S)) M = F;
        if (E !== F && E === C && E === I && E === D && E === Q && F === B && F === H && F !== g(x + 3, y)) K = M = F;
        if (E !== D && E === A && E === G && E === F && E === R && D === B && D === H && D !== g(x - 3, y)) J = L = D;
        if (E !== H && E === G && E === I && E === B && E === P && H === D && H === F && H !== g(x, y + 3)) L = M = H;
        if (E !== B && E === A && E === C && E === H && E === S && B === D && B === F && B !== g(x, y - 3)) J = K = B;
        if (b < e && E === G && E === H && E === I && E === S && E !== A && E !== D && E !== C && E !== F) J = K = B;
        if (k < e && E === A && E === B && E === C && E === P && E !== D && E !== G && E !== I && E !== F) L = M = H;
        if (f < e && E === A && E === D && E === G && E === Q && E !== B && E !== C && E !== I && E !== H) K = M = F;
        if (d < e && E === C && E === F && E === I && E === R && E !== B && E !== A && E !== G && E !== H) J = L = D;
        if (H !== B) {
          if (H !== A && H !== E && H !== C) { if (H === G && H === F && H === R && H !== D && H !== g(x + 2, y - 1)) L = M; if (H === I && H === D && H === Q && H !== F && H !== g(x - 2, y - 1)) M = L; }
          if (B !== I && B !== G && B !== E) { if (B === A && B === F && B === R && B !== D && B !== g(x + 2, y + 1)) J = K; if (B === C && B === D && B === Q && B !== F && B !== g(x - 2, y + 1)) K = J; }
        }
        if (F !== D) {
          if (D !== I && D !== E && D !== C) { if (D === A && D === H && D === S && D !== B && D !== g(x + 1, y + 2)) J = L; if (D === G && D === B && D === P && D !== H && D !== g(x + 1, y - 2)) L = J; }
          if (F !== E && F !== A && F !== G) { if (F === C && F === H && F === S && F !== B && F !== g(x - 1, y + 2)) K = M; if (F === I && F === B && F === P && F !== H && F !== g(x - 1, y - 2)) M = K; }
        }
      }
      const q = y * 2 * w * 2 + x * 2; o[q] = J; o[q + 1] = K; o[q + w * 2] = L; o[q + w * 2 + 1] = M;
    }
    return o;
  };

  const TETES = "ntJKsspwpmiApgpwedqeqpppzakqlEqqEnynqlEwlEthnggwmmgQtiywijmpGisfFmiiAsgpirAikkokwFjptenzowCdphKnsCpnnnqlEkkweisEiigwpBqEznmoCskyqytJsmpttJqqEssspyimrAytJmmdIgpmmgqhnrrAytJEknwEnkkwrrAzmpzmpBmmxkkwpit9jwrdriAqwErrAsowzosrwpsBgjwpnhnCfkfJkngqwwwwwEynnwjzCgixQejppssstqqqyCqwEtyJAwAAAidumsgpslswzsuBpEtJtyJEiiswsAmAkzwrjdCgpolsvqznrwiJkgjpsgwaskzagwmAkhqHwwmrAizkmDgsjpxljttnnnnzjpwwsbynjswhqntensgwosswkwlisgwplqEzDwtEnttJsisnlezlslnesoeJBjLkwxikpfkBcgwkwrAippkzkkJrAxkkpdkwzphqnwnnwisCeswlsqknwqEttntyJsDwBsgAAiqsglwEBqEtnJntJwCsoowsesClsmgpufkslsEtJwrAuikBqEtyJwspswpErAEAAmcgjwpwLpvdslosNmgimAsowzgpgowwlEmbiynJntJRfkynJgegBIezmpGlssikBwnwosskwwowuakglesowrmAnEJLMslCswgppjpktigogleskensjprmAzzwDkwmkgsosoqeiGssswaEkskwogwHeidikgdpennossBwEl9mjmdEnjlGsoisDCdpbirrAzikzcgmAADqgospimAdjpdCkdwjErAgEigzwwDgCzpwLzwossnkwwEriAoswkowdiknuksjptnJwgwKbnwowcugqsCogwkBnkwgCsetusjCplqEttJwwAkwnwoswjpriAonzErAsoswppEtJnnJiyqpdotnJxkglwspmpossnyJwmApmpwlsqACsiwqqEntJmmgeusjaekwwkqmwosqlEsswBnCtCiwigsswwgppwppikoiskswxxkrwAdwmkwwLIpoowpwptnJqlEswpswsnhnwBElmjqxzqogtnJtnJwzspmpFmmsesyknwsprrAttJllsEkkgjpttJ6LdfukirAttJpnwntJeqnbBqwgqBqEriAwiAynJage9FdgwgOkkuzkwwEqeewwwiHpizswowpppnnnynJsfkzggrmAskwkhnnyJCjpwmAwlszspjmpbpiwwEpgpBnnKnnntJmrAtrqnukpspowsyenkwwesgpeiHwimwAkkwGesytnmjpynJqgethnriAxjdjppwmplBEhBnfzkqwExxkwosswwsnkpppswgkowkenscgsosoistgintJrrApDsppkqlEunkoogtyJqwEgCprrAwmAsmpNugriAqnnsCppmpnfkjppkEnjppHpkwhnytJsisyiiwmzunksistnnggpwgpwlsPigpmpppptknsegKnekwwossnpklosoggowsr9iNenidkGwEskwufkwlEwmAkiiskwpgpqqEimAennzowaggwrApskrrAwkwArAwls9CezIpwknpjpkfkFmphknyyJttJslsswpwtitnJEnnsgwznkxqgxikwlErmApjpArizgpttJrwAwkniwAwqEomgttJszpqwEtnnpmplwEpdpwlEoowCskwwwkswpCpfikslsytnsowCpkmCpmggpmpgogrwAzswttJfnkntJfkktnJzkwwestnJytJuukFjpjddwzpwmpmugpikFkgknnsukyrimJpUKevgqCgwuRkwwArwAwoswAsqqEoowoswggposwossIspvpwzCptnJwCsowwmgpiiswmAuaeqwEowsNoswwEzispikjppzessfwFmpwdpqwCmmpeEewmpyenkjpnwnmmAckgesglBEnpkmegkiiEbixceBeeLeiFdpCaeazggspwhomjpwoswismqgwwwqknkkgynJieswsgzwpwnnkwwissgvmzwweostAisowGlssistBnqkggkweiswlEkkikkiinkDkwpspmmguzgttJzmpwlEwqEzzpwmijzpwkimmAekivBssCpCisgjentJimAsjdciglosnknEwAwkwqqEClszfkBueskwukgwrArkivGwiEspppllezigQtngspwmgGzskyiwqEkkwEnewCppspsnkDowKqnqigmspzmpsisfskLjpzwwjspwtsAwiCukwxdlwsmspokwkxmmspwwwuzkmmpNhpsmpCwswwwtiiwwsscghIpD9jzsswjpttJwlswgikggnnkisgIzpmmoswssppkwwCspksdwyCuqwOgiBwEsNsjwpeugsisoowxiknjewwetkixpkyriAEAsspEenBqevdwpmpwgmsgpvemsqgzwpwodwkitnJwowCskxiCwbndfkClsunkArAwistkiwosDowwmgkxkrkqwddCCpBtnHowinkzisswsGwEowgKwncigwwEqDgFmpHnksjpgwpCoselskwnHynsmpwrAmspAgdoswHwwzggjwqguqlsswneQsmioszswoosBwEwiiszswssxigoswwissigEhnBlEwupuGesjpqnnArAwssLwwrwAytJGxezoswrAwmpppkwspzisbrdsigjmpmmAtfpeqgmmADmgTigfjpauksmprkiBqnqspzwpkhpbgmxypzogElpyyngugtiipskujewlsukkuegtnJpmpiwswowzgpwggmwAGispEiqqnrwAwgpnEJwssBnniCkwwAirAimArAAAmAulezjpszwokwthnoowwggugewqEwkwllsjCeiukrrADswqtnwwOwwOzskwiAszwwlEMkkEHnyJiwqEc8gsswjjpgFpsmpBemoddnqnnqnwsslzsJfkgkwwgwLuplCsszpp8jBwEpppqsgjzpFFpttniwADgdwwixugjzpzBggswgCpvkwunkiwszsksnkhqnqsgpeipspkqntbiBxgtlpnnnLemOskfFprAdkggKlexhd9piraoBBnfxkqpCsikpmpq9eBknwieq9phBnmegHfkBcgjmpszwxegzagigiwwssspwki7sesmpsppBqnzwszwwttJrrAwzwzwsgjpwogpodHiijwpKynizkDoglxeJHgwrAwrAwrArkirkirkipzpSiiskgpwpuugpspDcgqzggwwqpkx9esejhenwggwynxleossmkgi9igspoowqmggyihBneoesggsegvysvkwDeg7nekBoOgiwwwoagpiippqwmAwbngsgbyiwwEwegywnizgTmgbwmKqnzswoswprisuggowowsdsphhniwjrmikwwkqnkqnnnJoowwGsArAwmAwjpzmpHqnFsgukkxqgttJwrAwrAosswwwBtnjzpsswsspxgdpwpwsgkpinikgspmggLjppzpnseCnkkqnmCpemitiipIpwzCwzCwzCwzCwzCwzCttJlqELzpntJ7IenyJqqEsHwsNssHwnjewjpmrApwpmspvkwzspCwsBwE6nmowdxfjGwErtwGissosknksikhEnwlsjspjNexikw9eFgggzgwiAEEivkwPzgzossspzFpwlsszsnikBleznktOiwkiymizowNssixkpxkBggEukwjwriikzksIpqBezBeuFwA8jDgwwspEnJndmzukyyJzIpmpdCudwknwdpltmwsCsgssmwxfpxfpCgpfCkxFgGkmudmwogGjewswwspslsfCkmppakkEtJFzIHkkntJBqnsmptgimEAoxghumBqnOCipIwwggmbdHggjwpaCpfskbwiBmg9piwqEkkwwqnwjpEBnwwwTAdwnnwmptnnolsvkwQknvkwCzpvkwmwpvkwtynkqgbenhengeiouewCswwnytiBqnnkkgjppwi9xeA9dupdHukwtngmpexgxEellExjewzguxkwxppdpvkwJkklieGxecggxugzhdlsswsdJjmgsgkgdngepkiIzemppCgipwptxpAiiAjdGsszlsuwwEtnJCkHwnmFpCgi", FORMES = new Map("1:386/0001,2:386/0002,3:386/0003,4:413,5:413/0002,6:492/0001,7:487/0001,8:479/0001,9:479/0002,10:479/0003,11:479/0004,12:479/0005,13:351/0001,14:351/0002,15:351/0003,16:550/0001,17:555/0001,18:648/0001,19:641/0001,20:642/0001,21:645/0001,22:646/0001,23:646/0002,24:647/0001,25:678,26:681/0001,27:710,28:710,29:710,30:711,31:711,32:711,33:3/0001,34:6/0001,35:6/0002,36:9/0001,37:65/0001,38:94/0001,39:115,40:127/0001,41:130/0001,42:142/0001,43:150/0001,44:150/0002,45:181/0001,46:212/0001,47:214/0001,48:229/0001,49:248/0001,50:257/0001,51:282/0001,52:303/0001,53:306/0001,54:308/0001,55:310/0001,56:354/0001,57:359/0001,58:445/0001,59:448/0001,60:460/0001,61:670/0005,62:380/0001,63:381/0001,64:260/0001,65:254/0001,66:302/0001,67:334/0001,68:475/0001,69:531/0001,70:319/0001,71:80/0002,72:208/0001,73:18/0001,74:362/0001,75:719/0001,76:376/0001,77:382/0001,78:383/0001,79:384/0001,80:25/0002,81:25/0003,82:25/0004,83:25,84:25/0006,85:25,86:720/0001,87:323/0001,88:428/0001,89:373/0001,90:15/0001,91:19/0001,92:20/0001,93:20/0001,94:25/0008,95:25/0009,96:25/0010,97:25/0011,98:25/0012,99:25/0013,100:26/0001,101:27/0001,102:28/0001,103:37/0001,104:38/0001,105:50/0001,106:51/0001,107:52/0001,108:53/0001,109:74/0001,110:75/0001,111:76/0001,112:88/0001,113:89/0001,114:103/0001,115:105/0001,116:658,117:658/0001,118:718/0001,119:718,120:718/0002,121:735,122:738,123:741/0001,124:741,125:741/0003,126:745/0001,127:746/0001,128:754,129:758,130:774/0002,131:774/0003,132:774/0004,133:774/0005,134:774/0006,135:774/0007,136:774/0001,137:774/0002,138:774/0003,139:774/0004,140:774/0005,141:774/0006,142:774/0007,143:778/0001,144:778,145:778/0001,146:784,147:801/0001,148:25/0014,149:105,150:743,151:744,152:745/0002,153:752,154:777,155:800,156:800,157:800/0003,158:25,159:133,160:25/0015,161:52/0002,162:77/0001,163:78/0001,164:79/0001,165:80/0001,166:83/0001,167:110/0001,168:122/0001,169:144/0001,170:145/0001,171:146/0001,172:199/0001,173:222/0001,174:263/0001,175:264/0001,176:554/0001,177:555/0002,178:555/0003,179:562/0001,180:618/0001,181:718/0001,182:845,183:845,184:849,185:875/0001,186:876,187:877/0001,188:888,189:889,190:890/0001,191:892/0001,192:893/0001,193:898,194:898,195:3/0002,196:6/0003,197:9/0002,198:12/0001,199:25/0001,200:52/0003,201:68/0001,202:94/0002,203:99,204:131/0001,205:133/0001,206:143/0001,207:569,208:809/0001,209:812,210:815,211:818,212:823,213:826,214:834,215:839,216:841/0001,217:842,218:844/0001,219:849/0002,220:851,221:858,222:861/0001,223:869/0063,224:879,225:884/0001,226:892,227:892/0001,228:849/0002,229:58/0001,230:59/0001,231:100/0001,232:101/0001,233:157/0001,234:211/0001,235:215/0001,236:503/0001,237:549/0001,238:570/0001,239:571/0001,240:628/0001,241:705/0001,242:706/0001,243:713/0001,244:724/0001,245:483/0001,246:484/0001,247:550/0002,248:902,249:905/0001,250:128/0001,251:128/0002,252:128/0003,253:194/0002,254:916,255:982/0001,256:964/0001,257:925/0001,258:978/0002,259:978/0001,260:931/0001,261:931/0002,262:931/0003,263:999/0001,264:1007/0001,265:1007,266:1007,267:1007,268:1008/0001,269:1008,270:1008,271:1008,272:901/0001,273:1017/0005,274:1017/0006,275:1017/0007,276:1024/0001,277:1024/0002,278:36/0001,279:71/0001,280:121/0001,281:149/0001,282:154/0001,283:160/0001,284:227/0001,285:478/0001,286:500/0001,287:530/0001,288:545/0001,289:560/0001,290:604/0001,291:609/0001,292:652/0001,293:655/0001,294:658/0002,295:668/0001,296:670/0006,297:687/0001,298:689/0001,299:691/0001,300:701/0001,301:718/0005,302:780/0001,303:870/0001,304:26/0002,305:26/0003,306:358/0001,307:359/0002,308:398/0001,309:445/0002,310:448/0002,311:485/0001,312:491/0002,313:623/0001,314:678/0001,315:740/0001,316:768/0001,317:801/0002,318:801/0003,319:807/0001,320:952/0001,321:970/0001,322:978/0003,323:978/0005,324:978/0004,325:998/0001,326:678/0001".split(",").map(x => { const [i, p] = x.split(":"); return [1e4 + +i, p]; })), A64 = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_";
  const vise = id => { const i = (id > 1e4 ? 1025 + id - 1e4 - 1 : id - 1) * 3; return [0, 1, 2].map(z => A64.indexOf(TETES[i + z] || "v") / 63); };
  const PMD = "PMDCollab/SpriteCollab@master/portrait/", FINS = new Map();
  const portrait = id => { const [a, ...b] = (FORMES.get(id) || String(id)).split("/"); return FINS.get(id) || "https://cdn.jsdelivr.net/gh/" + PMD + [a.padStart(4, "0"), ...b].join("/") + "/Normal.png"; };
  const affine = async id => {
    if (FINS.has(id)) return;
    const i = await ime(portrait(id)), c = document.createElement("canvas"), x = c.getContext("2d");
    c.width = c.height = 40; x.drawImage(i, 0, 0);
    const z = lisse(new Uint32Array(x.getImageData(0, 0, 40, 40).data.buffer), 40, 40, 160, 160);
    c.width = c.height = 160; x.drawImage(...z, 0, 0, 160, 160);
    FINS.set(id, c.toDataURL());
  };

  const anime = o => Promise.all([o.k, o.k2].filter(Boolean).map((k, i) => atlas(k, o.dos, !i && o.chro).then(a => { let n = Math.floor(Math.random() * 40); return { w: a.w, h: a.bas, W: a.w * 2, H: a.bas * 2, px: () => a.vue(n), pas: () => (n++, 100), vide: a.vide }; })));
  const charge = o => atlas(o.k, o.dos, o.chro);

  const ATLAS = new Map();
  const atlas = (k, dos, chro) => {
    const id = k + (dos ? "b" : "") + (chro ? "s" : "");
    if (ATLAS.has(id)) return ATLAS.get(id);
    const p = "images/pokemon/" + (EXP.has(k) && !(dos && k === "968") ? "exp/" : "") + (dos ? "back/" : "") + (chro ? "shiny/" : "") + k, z = (async () => {
      const [i, d] = await Promise.all([deux(p + ".png", ime), deux(p + ".json", u => fetch(u).then(r => r.ok ? r.json() : Promise.reject()))]);
      const t = d.textures ? d.textures[0] : d, l = (Array.isArray(t.frames) ? t.frames : Object.entries(t.frames).map(([filename, f]) => ({ filename, ...f }))).sort((a, b) => parseInt(a.filename) - parseInt(b.filename));
      const W = i.naturalWidth, w = l[0].sourceSize.w, h = l[0].sourceSize.h, vu = new Map();
      let bas = 0, pix = null; l.forEach(f => { bas = Math.max(bas, f.spriteSourceSize.y + f.frame.h); });
      const vue = n => {
        if (!pix) { const c = document.createElement("canvas"), x = c.getContext("2d", { willReadFrequently: true }); c.width = W; c.height = i.naturalHeight; x.drawImage(i, 0, 0); pix = new Uint32Array(x.getImageData(0, 0, W, c.height).data.buffer); }
        const f = l[n % l.length], q = f.frame, o = f.spriteSourceSize, e = [q.x, q.y, o.x, o.y].join();
        if (!vu.has(e)) {
          const b = new Uint32Array(w * h);
          for (let y = 0; y < q.h && y + o.y < h; y++) b.set(pix.subarray((q.y + y) * W + q.x, (q.y + y) * W + q.x + Math.min(q.w, w - o.x)), (y + o.y) * w + o.x);
          vu.set(e, mmpx(b, w, h));
        }
        return vu.get(e);
      };
      return { w, h, bas, vue, vide() { vu.clear(); pix = null; } };
    })();
    z.catch(() => ATLAS.delete(id));
    ATLAS.set(id, z);
    if (ATLAS.size > 40) ATLAS.delete(ATLAS.keys().next().value);
    return z;
  };
  const DESSINS = { soleil: ["....y....|.y..y..y.|..yyyyy..|..ywwwy..|yyywwwyyy|..ywwwy..|..yyyyy..|.y..y..y.|....y...."], goutte: ["...e...|...e...|..eee..|..ewe..|.ewwee.|.eweee.|eeweeee|eeeeeee|.eeeee."], flocon: ["....w....|.w..w..w.|..w.w.w..|...www...|wwwwwwwww|...www...|..w.w.w..|.w..w..w.|....w...."], sable: ["..mmmm...|.m....mm.|.....mmm.|.mmmmm...|m........|.mmm.mmm.|....m...."], vent: [".....ww..|....w..w.|.......w.|wwwwwwww.|.........|wwwwww...|......w..|....ww..."], feuille: ["......gg|...gggg.|..gllgg.|.gllggg.|.glgggg.|.gggggg.|g.ggg...|g......."], spirale: ["..ttttt..|.t.....t.|t..ttt..t|t.t...t.t|t.t.t.t.t|t.t..t..t|t..t....t|.t..tttt.|..t......"], sablier: ["wwwwwww|.y...y.|.yyyyy.|..yyy..|...y...|..y.y..|.y.y.y.|.yyyyy.|wwwwwww"], mur: ["wwwwwww|wEEEEEw|wEwEEEw|wEEEEEw|wEEEEEw|.wEEEw.|..wEw..|...w..."], toile: ["w...w...w|.w..w..w.|..wwwww..|..w.w.w..|wwwwwwwww|..w.w.w..|..wwwww..|.w..w..w.|w...w...w"], flamme: ["....r....|....rr...|...rro...|..rroor..|..rooor..|.rrooyrr.|.rooyyor.|rrooyyorr|rooyywyor|rooywwyor|.rooyyor.|..rrrrr..", "...r.....|..rr...r.|..rrr....|.rrror...|.rooorr..|.rooyorr.|rrooyyor.|rooyyyorr|rooywyyor|rooywwyor|.rooyyor.|..rrrrr..", ".....r...|.r..rr...|...rrr...|...roorr.|..rrooor.|.rrooyor.|.rooyyorr|rrooyyyor|rooyywyor|rooywwyor|.rooyyor.|..rrrrr.."], bulle: ["..ppp..|.pvlvp.|pvwlvvp|pvlvvvp|pvvvvvp|.pvvvp.|..ppp..", ".ppp.|pvlvp|pvvvp|pvvvp|.ppp."], crane: [".wwwwwww.|wwwwwwwww|wkkwwwkkw|wkkwwwkkw|wwwwkwwww|.wwwwwww.|.wkwkwkw.|.wwwwwww."], z: ["wwwwwww|wwwwwww|....www|...www.|..www..|.www...|wwwwwww|wwwwwww", "wwwww|...ww|..ww.|.ww..|wwwww"], eclair: ["....yyy|...yyy.|..yyy..|.yyyyy.|yyyyy..|..yyy..|..yy...|.yy....|.y.....", ".yyy...|..yyy..|...yyy.|.yyyyyy|..yyy..|...yy..|....yy.|.....y."], etoile: ["...y...|...y...|yyywyyy|.ywwwy.|..yyy..|.yy.yy.|.y...y."], pousse: [".gg...gg.|gllg.gllg|gllg.gllg|.gggggg..|....g....|....g....|...bbb...|..bbbbb.."], coeur: [".kk.kk.|kkwkkkk|kwkkkkk|.kkkkk.|..kkk..|...k..."], glace: ["....w....|...wc....|...wci...|..wcci...|..wcci.w.|.wccii.wc|.wcciiwci|.wcciiwci|wccciiwci|wccciiccd|wcccciicd|cccciiidd"], roc: ["..nnn...|.nmmmnn.|nmmmfffn|nmmffffn|nmffffnn|.nffnn..|..nn....", ".nnn..|nmmfn.|nmfffn|nffffn|.nnnn."], picot: ["....s....|....s....|...sss...|...sgs...|..ssgss..|.ssgggss.|ss.ggg.ss"], toxique: ["....l....|....l....|...lll...|...lvl...|..llvll..|.llvvvll.|ll.vvv.ll"] }, TONS = { r: "#c3271b", o: "#f2701d", y: "#ffd23f", w: "#fffbe6", p: "#4b1d7a", v: "#8b3fc4", l: "#cf94f2", k: "#1a1420", g: "#2f8f3a", b: "#7a4b22", c: "#a9e6fb", i: "#5fb9e6", d: "#2f7fb8", n: "#4a3b30", m: "#c9b094", f: "#8f7761", s: "#dfe4ec", e: "#6fb6ff", E: "#4d5a7a", t: "#ff9ae0" };
  const TEINTES = { pousse: { l: "#9be36a" }, coeur: { k: "#f0487f", w: "#ffd6e4" }, picot: { g: "#8d95a5" } }, BITS = {};
  const bit = (n, k) => {
    const id = n + k;
    if (BITS[id]) return BITS[id];
    const l = DESSINS[n][k].split("|"), w = l[0].length, h = l.length, c = document.createElement("canvas"), x = c.getContext("2d"), T = { ...TONS, ...TEINTES[n] };
    c.width = w + 2; c.height = h + 2;
    const pose = (X, Y, f) => l.forEach((q, j) => [...q].forEach((z, i) => { if (z !== ".") { x.fillStyle = f || T[z]; x.fillRect(i + X, j + Y, 1, 1); } }));
    [[0, 1], [2, 1], [1, 0], [1, 2]].forEach(([a, b]) => pose(a, b, "#120c14"));
    pose(1, 1);
    return BITS[id] = c;
  };
  const icone = n => { const id = "u" + n; return BITS[id] = BITS[id] || bit(n, 0).toDataURL(); };
  const FILTRES = { brn: "255,84,16", psn: "150,64,214", tox: "104,16,170", par: "255,216,40", slp: "18,22,64", frz: "120,214,255" };
  const contour = (c, w, h) => {
    const p = document.createElement("canvas"); p.width = w; p.height = h; const z = p.getContext("2d", { willReadFrequently: true }); z.drawImage(c, 0, 0, w, h); const d = z.getImageData(0, 0, w, h).data, col = [];
    let g = w, dr = 0, ht = h, b = 0;
    for (let x = 0; x < w; x++) { let a = -1, z = -1; for (let y = 0; y < h; y++) if (d[(y * w + x) * 4 + 3] > 90) { if (a < 0) a = y; z = y; } col.push([a, z]); if (a >= 0) { g = Math.min(g, x); dr = Math.max(dr, x); ht = Math.min(ht, a); b = Math.max(b, z); } }
    if (dr <= g) return null;
    const pts = [.5, .16, .84, .32, .68, .06, .94, .42, .6].map((f, i) => { const x = Math.round(g + (dr - g) * f), [a, z] = col[x]; return a < 0 ? null : [x, Math.round(a + (z - a) * [.62, .8, .86, .42, .5, .95, .6, .97, .2][i])]; }).filter(Boolean);
    return { g, dr, ht, b, w: dr - g, h: b - ht, cx: (g + dr) / 2, pts };
  };
  const MX = 26, MY = 34;
  const effets = (f, o, c, w, h) => {
    const e = o.etat, cv = o.et, x = cv.getContext("2d"), t = f.t, cle = e.st + e.vol.join() + (o.al ? "a" : "");
    if (!cle && !cv._plein) return;
    x.clearRect(0, 0, cv.width, cv.height); cv._plein = cle;
    if (!cle) return;
    const q = f.con = f.con || contour(c, w, h);
    if (e.st !== "frz") f.gel = null;
    if (!q) return;
    const met = (n, k, X, Y) => { const b = bit(n, k); x.drawImage(b, Math.round(MX + X - b.width / 2), Math.round(MY + Y - b.height)); };
    if (o.al) for (let i = 0; i < 24; i++) { const v = (t * 1.5 + i * 11) % 44, s = v < 18 ? 2 : 1; x.fillStyle = v < 20 ? "#ff2b38" : "#8c0d18"; x.fillRect(Math.round(MX + q.g - 4 + (q.w + 8) * ((i * .618) % 1) + Math.sin(t * .3 + i) * 2), Math.round(MY + q.b - 2 - v * q.h / 34), s, s); }
    if (e.st === "brn") {
      q.pts.forEach(([X, Y], i) => met("flamme", (t + i * 2) % 3, X, Y + 5 - (t + i) % 2));
      for (let i = 0; i < 7; i++) { const v = (t * 2 + i * 13) % 34; x.fillStyle = v < 12 ? "#ffd23f" : v < 22 ? "#f2701d" : "#5a4a48"; x.fillRect(Math.round(MX + q.g + q.w * ((i * .37) % 1) + Math.sin(t * .4 + i) * 3), Math.round(MY + q.ht + q.h * .4 - v), 2, 2); }
    }
    if (e.st === "psn" || e.st === "tox") {
      const n = e.st === "tox" ? 7 : 5;
      for (let i = 0; i < n; i++) { const v = (t + i * 5) % 18, [X, Y] = q.pts[i % q.pts.length]; met("bulle", v < 11 ? 0 : 1, X + Math.sin(t * .35 + i * 2) * 3, Y + 4 - v * 1.6); }
      if (e.st === "tox") met("crane", 0, q.cx, q.ht - 3 - Math.round(Math.sin(t * .3) * 1.5));
    }
    if (e.st === "par") q.pts.forEach(([X, Y], i) => { if ((t + i * 3) % 8 < 3) met("eclair", (t + i) % 2, X + ((t >> 3) + i) % 3 * 4 - 4, Y + 4); });
    if (e.st === "slp") for (let i = 0; i < 3; i++) { const v = (t * .5 + i * 8) % 24; met("z", v < 9 ? 1 : 0, q.cx + q.w * .18 + v * .9 + Math.sin(v * .5) * 2, Math.max(9 - MY, q.ht + 6 - v * 1.15)); }
    if (e.st === "frz") {
      if (!f.gel) {
        const forme = (r, col) => { const d = document.createElement("canvas"), y = d.getContext("2d"); d.width = cv.width; d.height = cv.height; y.imageSmoothingEnabled = false; for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) if (Math.abs(i) + Math.abs(j) <= r + 1) y.drawImage(c, MX + i, MY + j, w, h); y.globalCompositeOperation = "source-in"; y.fillStyle = col; y.fillRect(0, 0, d.width, d.height); return d; };
        const a = f.gel = forme(5, "#f2fcff"), y = a.getContext("2d");
        y.globalCompositeOperation = "destination-out"; y.drawImage(forme(4, "#000"), 0, 0);
        y.globalCompositeOperation = "source-over"; y.globalAlpha = .5; y.drawImage(forme(4, "#8fdcff"), 0, 0);
        y.globalCompositeOperation = "source-atop"; y.globalAlpha = .7; y.fillStyle = "#fff";
        for (let i = 0; i < q.h + 10; i++) { y.fillRect(Math.round(MX + q.g + q.w * .5 - i * .6), MY + q.ht - 5 + i, 5, 1); y.fillRect(Math.round(MX + q.g + q.w * .5 + 9 - i * .6), MY + q.ht - 5 + i, 2, 1); y.fillRect(Math.round(MX + q.g + q.w * 1.05 - i * .6), MY + q.ht - 5 + i, 3, 1); }
      }
      x.drawImage(f.gel, 0, 0);
      met("glace", 0, q.g - 2, q.b + 5); met("glace", 0, q.dr - 1, q.b + 6);
    }
    if (e.vol.includes("leechseed")) q.pts.slice(0, 3).forEach(([X, Y], i) => met("pousse", 0, X + ((t >> 2) + i) % 2, Y + 3));
    if (e.vol.includes("confusion")) for (let i = 0; i < 4; i++) { const a = t * .42 + i * 1.571; met("etoile", 0, q.cx + Math.cos(a) * Math.max(16, q.w * .36), Math.max(10 - MY, q.ht + 3 + Math.sin(a) * 5)); }
    if (e.vol.includes("attract")) for (let i = 0; i < 3; i++) { const v = (t + i * 7) % 21; met("coeur", 0, q.cx + (i - 1) * q.w * .3 + Math.sin(v * .5) * 2, q.ht + 12 - v); }
  };
  const sol = (cv, l, loin) => {
    const x = cv.getContext("2d");
    cv.width = 132; cv.height = 40; x.clearRect(0, 0, 132, 40);
    const met = (n, k, X, Y) => { const b = bit(n, k); x.fillStyle = "rgba(8,8,18,.4)"; x.fillRect(X - 4, Y - 1, 9, 2); x.drawImage(b, Math.round(X - b.width / 2), Math.round(Y - b.height)); };
    if (l.stickyweb) {
      x.strokeStyle = "#f4f6ff"; x.lineWidth = 1; x.globalAlpha = .9;
      const R = i => [66 + Math.cos(i * Math.PI / 5) * 60, 22 + Math.sin(i * Math.PI / 5) * 16];
      x.beginPath();
      for (let i = 0; i < 10; i++) { const [a, b] = R(i); x.moveTo(66, 22); x.lineTo(a, b); }
      [.34, .64, .95].forEach(k => { for (let i = 0; i <= 10; i++) { const [a, b] = R(i); x[i ? "lineTo" : "moveTo"](66 + (a - 66) * k, 22 + (b - 22) * k); } });
      x.stroke(); x.globalAlpha = 1;
    }
    const pos = [[20, 24], [108, 22], [44, 36], [86, 37], [8, 34], [122, 33], [64, 39]];
    for (let i = 0; i < Math.min(7, (l.spikes || 0) * 2 + (l.spikes ? 1 : 0)); i++) met("picot", 0, pos[i][0], pos[i][1]);
    for (let i = 0; i < (l.toxicspikes || 0) * 2 + (l.toxicspikes ? 1 : 0); i++) met("toxique", 0, pos[i][0] + 12, pos[i][1] - 3);
  };
  const roche = i => bit("roc", i % 2);
  const ACTIFS = new Set(); let rythme = 0;
  const tourne = T => {
    ACTIFS.forEach(a => { if (a.vu && !a.c.isConnected) { ACTIFS.delete(a); a.l.forEach(z => z.vide()); return; } a.vu = a.vu || a.c.isConnected; a.bat(T); });
    rythme = ACTIFS.size ? requestAnimationFrame(tourne) : 0;
  };
  const sprite = async (c, om, o) => {
    const l = await anime(o), [a, b] = l, tb = b ? Math.max(.65, Math.min(1.5, b.w / a.w)) : 1, coupe = b ? Math.round(b.h * .5) : 0, haut = b ? Math.round(a.h * .52 * tb) : 0;
    const w = b ? Math.max(b.w, Math.ceil(a.w * tb)) : a.w, h = b ? b.h - coupe + haut : a.h, x = c.getContext("2d"), y = om.getContext("2d"), e = Math.max(1.5, Math.min(5, (parseFloat(getComputedStyle(c).zoom) || 2) * (devicePixelRatio || 1)));
    const parts = b ? [[b, coupe / b.h, 1, (w - b.w) / 2, haut, b.w, b.h - coupe], [a, 0, .52, (w - a.w * tb) / 2, 0, a.w * tb, haut]] : [[a, 0, 1, 0, 0, w, h]];
    c.width = Math.round(w * e); c.height = Math.round(h * e); om.width = w; om.height = h; c.style.width = om.style.width = w + "px";
    if (o.et) { o.et.width = w + MX * 2; o.et.height = h + MY + 8; o.et.style.width = w + MX * 2 + "px"; }
    l.forEach(z => z.pas());
    const f = { c, l, t: Math.floor(Math.random() * 40), tic: 0, proch: 0, cle: "", bat(T) {
      const st = o.etat ? o.etat.st : "", tic = T - f.tic >= 100;
      if (tic) { f.tic = T; f.t++; }
      let neuf = 0;
      if (st === "frz" || st === "par" && f.t % 16 < 7) f.proch = T;
      else for (let k = 0; k < 3 && T >= f.proch; k++) { let d = 0; l.forEach(z => { d = z.pas(); }); f.proch = Math.max(f.proch, T - 60) + d * (st === "slp" ? 3 : 1); neuf = 1; }
      f.trace(neuf);
      if (tic && o.et) effets(f, o, c, w, h);
    }, trace(neuf) {
      const st = o.etat ? o.etat.st : "", eclat = st === "par" && f.t % 16 < 2, vac = st === "brn" ? f.t % 3 : 0, cle = st + eclat + vac;
      if (!neuf && f.cle === cle) return;
      f.cle = cle;
      x.globalCompositeOperation = "source-over"; x.clearRect(0, 0, c.width, c.height);
      parts.forEach(([z, d, q, X, Y, W, H]) => { const [i, g, t, m, n] = lisse(z.px(), z.W, z.H, Math.round(z.w * e), Math.round(z.h * e), true); x.drawImage(i, g, t + n * d, m, n * (q - d), Math.round(X * e), Math.round(Y * e), Math.round(W * e), Math.round(H * e)); });
      if (FILTRES[st]) {
        x.globalCompositeOperation = "source-atop";
        if (st === "brn") { const g = x.createLinearGradient(0, 0, 0, c.height); g.addColorStop(.1, "rgba(255,120,20,.12)"); g.addColorStop(1, `rgba(255,60,0,${.56 + vac * .06})`); x.fillStyle = g; } else x.fillStyle = `rgba(${FILTRES[st]},${st === "par" ? eclat ? .8 : .2 : { psn: .4, tox: .54, slp: .5, frz: .5 }[st]})`;
        x.fillRect(0, 0, c.width, c.height);
      }
      if (o.teinte) { x.globalCompositeOperation = "source-atop"; x.fillStyle = o.teinte; x.fillRect(0, 0, c.width, c.height); }
      y.globalCompositeOperation = "copy"; y.drawImage(c, 0, 0, w, h); y.globalCompositeOperation = "source-in"; y.fillStyle = "#060816"; y.fillRect(0, 0, w, h);
    } };
    f.trace(1); if (o.et) effets(f, o, c, w, h);
    if (o.etat) o.etat.maj = () => { f.trace(1); if (o.et) effets(f, o, c, w, h); };
    if (calme.matches) return;
    ACTIFS.add(f); if (!rythme) rythme = requestAnimationFrame(tourne);
  };

  const AIR = { neige: [46, 0, "#ffffff", 3], braise: [34, 1, "#ffa640", 3], sable: [30, 2, "#ffe0a8", 2], eclat: [26, 1, "#d9b4ff", 3], petale: [40, 0, "#ffc2d8", 4], bulle: [30, 1, "#d6fbff", 4], pluie: [90, 3, "#bcd0ff", 11], pollen: [26, 4, "#fff6c8", 2] };
  const LIEUX = { cimes: ["neige", 1, 0, "rgba(120,150,220,.06)"], plage: ["pollen", 1, .8, ""], volcan: ["braise", .7, 0, "rgba(255,96,20,.1)", 1], desert: ["sable", 1, .8, "rgba(255,190,90,.07)"], aurore: ["neige", .35, .5, "rgba(30,70,170,.2)"], celeste: ["pollen", 1.3, .8, ""], cerisiers: ["petale", .8, .8, "rgba(255,150,180,.05)"], canyon: ["sable", .8, .8, "rgba(255,150,70,.07)"], abysses: ["bulle", 0, 1.6, "rgba(0,130,160,.2)"], neon: ["pluie", 0, 1, "rgba(50,40,150,.2)"], prairie: ["pollen", 1, 1, ""], distorsion: ["eclat", .5, .8, "rgba(90,30,180,.18)"], lune: ["pollen", 0, 0, ""], cristaux: ["eclat", 0, 1, "rgba(50,60,200,.14)"], manoir: ["pollen", .5, 0, "rgba(40,30,120,.2)"], champis: ["pollen", .3, 1, "rgba(20,110,130,.16)"], jungle: ["pollen", 1, .8, ""], centrale: ["pluie", 1.4, .6, "rgba(40,60,120,.14)"], ruines: ["braise", .6, 0, "rgba(160,30,20,.12)"], megalopole: ["eclat", .2, .6, "rgba(40,40,170,.16)"] };
  const VS = "#version 300 es\nout vec2 v;void main(){vec2 p=vec2(gl_VertexID%2,gl_VertexID/2)*2.;v=vec2(p.x,1.-p.y);gl_Position=vec4(p*2.-1.,0,1);}";
  const FS = "#version 300 es\nprecision highp float;in vec2 v;uniform sampler2D I,M,N;uniform vec2 par;uniform vec3 k;uniform float t;out vec4 o;float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}vec4 ma(vec2 u){return texture(M,vec2(clamp(u.x,.004,.996)*.5,u.y));}void main(){vec2 u=v+par*(texture(M,vec2(.5+clamp(v.x,.004,.996)*.5,v.y)).r-.42);vec3 m=ma(u).rgb;vec2 q=floor(u*vec2(533.,333.));float on=m.r;vec2 e=vec2(0);if(on>.05){e.x=(sin(q.y*.62+t*2.)+sin(q.y*.23-t*1.3+q.x*.06))*.0009*on;e.y=sin(q.x*.21+t*1.7)*.0009*on;}if(m.g>.05)e.x+=(sin(t*1.3+u.x*12.+u.y*6.)+.5*sin(t*2.7+u.x*37.))*.00105*k.y*m.g;vec3 c=texture(I,u+e).rgb;if(m.b>.02&&k.x>0.){vec2 n=vec2(u.x,min(u.y/.36,.99));c+=m.b*(texture(N,n+vec2(t*.0016*k.x,0)).rgb-texture(N,n).rgb);}if(on>.3){float r=h(q),s=step(.978,r)*pow(max(0.,sin(t*(1.2+r)+h(q+7.)*40.)),10.);c+=k.z>.5?vec3(0):vec3(.75)*s;if(k.z>.5)c*=1.+.16*sin(t*1.4+q.x*.05+q.y*.08)*on;}o=vec4(c,1);}";
  const VP = "#version 300 es\nuniform float t,g,s;uniform vec2 R;out float a;float h(float n){return fract(sin(n*91.345)*47453.545);}void main(){float i=float(gl_VertexID),z=.55+.75*h(i+3.),x=h(i),y=h(i+50.),w=.6+.8*h(i+9.);vec2 p;if(g<.5)p=vec2(x+.05*sin(t*w*.7+i),fract(y+t*.045*w*z))+vec2(t*.012*z,0);else if(g<1.5)p=vec2(x+.03*sin(t*w+i),1.-fract(y+t*.06*w*z));else if(g<2.5)p=vec2(x+t*.16*w*z,y+.02*sin(t+i));else if(g<3.5)p=vec2(x-t*.03,fract(y+t*1.25*w));else p=vec2(x+.03*sin(t*.4*w+i),y+.03*cos(t*.33*w+i*2.));p=fract(p);vec2 c=p*2.-1.;a=(g>3.5?.45+.4*sin(t*w+i):.85)*(g<2.5&&g>1.5?.6:1.)*smoothstep(0.,.08,p.y)*smoothstep(1.,.9,p.y);gl_Position=vec4(c.x,-c.y,0,1);gl_PointSize=max(1.,floor(s*z+.5))*R.x/533.;}";
  const FP = "#version 300 es\nprecision mediump float;uniform vec3 c;uniform float g;in float a;out vec4 o;void main(){vec2 p=gl_PointCoord-.5;if(g>2.5&&g<3.5&&abs(p.x-p.y*.03)>.05)discard;if(g>1.5&&g<2.5&&abs(p.y)>.22)discard;float b=a*(g>2.5&&g<3.5?.34:1.);o=vec4(c*b,b);}";
  let LENT = 0;
  const decor = (hote, k) => {
    const im = hote.querySelector(".dec");
    if (!im || calme.matches || LENT > 1) return;
    const c = document.createElement("canvas"), L = LIEUX[k], A = AIR[L[0]], e = devicePixelRatio || 1, b = im.getBoundingClientRect(), W = LENT ? 800 : Math.max(800, Math.min(1600, Math.round(Math.max(b.width, b.height * 1.6) * Math.min(e, 1.5) / 160) * 160));
    c.className = "dec"; c.width = W; c.height = W / 1.6;
    const g = c.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "low-power" });
    if (!g) return;
    const fin = () => { const x = g.getExtension("WEBGL_lose_context"); if (x) x.loseContext(); };
    const mk = (vs, fs) => { const p = g.createProgram(); [[g.VERTEX_SHADER, vs], [g.FRAGMENT_SHADER, fs]].forEach(([y, s]) => { const h = g.createShader(y); g.shaderSource(h, s); g.compileShader(h); g.attachShader(p, h); }); g.linkProgram(p); return new Proxy({ p }, { get: (o, n) => n in o ? o[n] : o[n] = g.getUniformLocation(p, n) }); };
    Promise.all([ime(im.src), ime("decors/" + k + "-m.webp"), ime("decors/" + k + "-n.webp")]).then(l => {
      if (!hote.isConnected) return fin();
      const D = mk(VS, FS), P = mk(VP, FP), vao = g.createVertexArray(), col = [1, 3, 5].map(i => parseInt(A[2].slice(i, i + 2), 16) / 255);
      g.bindVertexArray(vao);
      l.forEach((i, n) => { g.activeTexture(g.TEXTURE0 + n); g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, i); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, n === 2 ? g.MIRRORED_REPEAT : g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); });
      g.viewport(0, 0, c.width, c.height); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
      let der = 0, moy = 33, n = 0;
      const peins = T => {
        if (!c.isConnected) return fin();
        if (T - der < 31 || document.hidden) return requestAnimationFrame(peins);
        if (T - der < 600 && ++n > 8) moy += (T - der - moy) * .12;
        if (moy > 62) { LENT++; if (c.width > 800 && LENT < 2) { c.width = 800; c.height = 500; g.viewport(0, 0, 800, 500); moy = 33; n = 0; } else { c.remove(); return fin(); } }
        requestAnimationFrame(peins);
        der = T; const t = T / 1000;
        g.disable(g.BLEND); g.useProgram(D.p); g.uniform1i(D.I, 0); g.uniform1i(D.M, 1); g.uniform1i(D.N, 2); g.uniform1f(D.t, t); g.uniform2f(D.par, Math.sin(t * .23) * .011, Math.sin(t * .17 + 1) * .005); g.uniform3f(D.k, L[1], L[2], L[4] || 0); g.drawArrays(g.TRIANGLES, 0, 3);
        g.enable(g.BLEND); g.useProgram(P.p); g.uniform1f(P.t, t); g.uniform1f(P.g, A[1]); g.uniform1f(P.s, A[3]); g.uniform2f(P.R, c.width, c.height); g.uniform3f(P.c, ...col); g.drawArrays(g.POINTS, 0, A[0]);
        if (!c.classList.contains("la")) c.classList.add("la");
      };
      im.after(c); requestAnimationFrame(peins);
    }, () => {});
  };
  const entaille = (hote, o) => {
    const W = hote.clientWidth, H = hote.clientHeight, N = W < 700 ? 7 : 11, al = (a, b) => a + Math.random() * (b - a), demi = Math.max(76, H * .2), pente = Math.min(W * .3, H * .24), axe = x => H * .5 + pente * (.5 - x / W);
    const xs = Array.from({ length: N + 1 }, (_, i) => i === 0 ? -30 : i === N ? W + 30 : W * i / N + al(-.3, .3) * W / N), fil = xs.map((x, i) => axe(x) + (i % 2 ? 1 : -1) * al(.012, .034) * H), haut = xs.map((_, i) => al(.72, .92) + (i % 2 ? .3 : 0)), bas = xs.map((_, i) => al(.72, .92) + (i % 2 ? 0 : .3));
    const poly = (h, g, dx, dy) => "polygon(" + xs.map((x, i) => [x + dx, fil[i] - h * haut[i] * demi - g + dy]).concat(xs.map((x, i) => [x + dx, fil[i] + h * bas[i] * demi + g + dy]).reverse()).map(p => p[0].toFixed(1) + "px " + p[1].toFixed(1) + "px").join(",") + ")";
    const c = document.createElement("div"), [vx, vy, vf] = o.vise, S = Math.max(demi * 2.5 / vf, W < 700 ? W * 1.15 : 0), cx = W * (o.miroir ? .4 : .6), t = { duration: o.ms, fill: "both" };
    c.className = "cut"; c.style.setProperty("--k", o.k); c.style.setProperty("--a", Math.atan2(-pente, W) + "rad");
    c.innerHTML = `<svg viewBox="0 0 ${W} ${H}"><path pathLength="1" d="M${xs.map((x, i) => x.toFixed(1) + " " + fil[i].toFixed(1)).join("L")}"/></svg><i class="e0"></i><i class="e1"></i><div class="e2"><i></i></div>${Array.from({ length: 14 }, (_, i) => { const x = al(.05, .95) * W, z = al(12, W < 700 ? 34 : 60); return `<i class="ec" style="left:${x}px;top:${axe(x)}px;width:${z}px;height:${z}px;background:${["#fff", "var(--k)", "#0b0d18"][i % 3]};clip-path:polygon(${al(0, 40)}% 0,100% ${al(20, 80)}%,${al(10, 60)}% 100%)"></i>`; }).join("")}${o.texte}`;
    if (o.im) { const s = o.im.style; s.width = S + "px"; s.left = cx - S * (o.miroir ? 1 - vx : vx) + "px"; s.top = axe(cx) - S * vy + "px"; if (o.miroir) s.scale = "-1 1"; c.querySelector(".e2").append(o.im); o.im.animate([{ transform: `translateX(${-.035 * W}px)` }, { transform: `translateX(${.03 * W}px)` }], t); }
    hote.replaceChildren(c);
    const lame = (e, g, dx, dy) => { const f = poly(0, 1, 0, 0); c.querySelector(e).animate([{ clipPath: poly(0, 0, 0, 0) }, { clipPath: f, offset: .12, easing: "cubic-bezier(.2,.9,.3,1)" }, { clipPath: poly(1.16, g, dx, dy), offset: .22 }, { clipPath: poly(1, g, dx, dy), offset: .3 }, { clipPath: poly(1.07, g, dx, dy), offset: .84, easing: "cubic-bezier(.7,0,1,.6)" }, { clipPath: poly(0, 0, 0, 0) }], t); };
    lame(".e0", 13, -9, 9); lame(".e1", 5, 0, 0); lame(".e2", 0, 0, 0);
    c.animate([{ backgroundColor: "rgba(6,8,20,0)" }, { backgroundColor: "rgba(6,8,20,.62)", offset: .12 }, { backgroundColor: "rgba(6,8,20,.62)", offset: .84 }, { backgroundColor: "rgba(6,8,20,0)" }], t);
    c.querySelector("path").animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0, offset: .11 }, { strokeDashoffset: 0 }], t);
    c.querySelectorAll(".ec").forEach(e => { const a = al(0, 6.28), d = al(.18, .5) * Math.max(W, H) * .8; e.animate([{ transform: "scale(0)" }, { transform: "scale(1)", offset: .12 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) rotate(${al(-300, 300)}deg)`, opacity: 1, offset: .5 }, { transform: `translate(${Math.cos(a) * d * 1.15}px,${Math.sin(a) * d * 1.15 + 40}px) rotate(${al(-360, 360)}deg)`, opacity: 0, offset: .7 }, { opacity: 0 }], { ...t, easing: "ease-out" }); });
    c.querySelector(".gr").animate([{ transform: "translateX(40%) skewX(-12deg)", opacity: 0 }, { transform: "translateX(40%) skewX(-12deg)", opacity: 0, offset: .2, easing: "cubic-bezier(.1,.9,.2,1)" }, { transform: "none", opacity: 1, offset: .32 }, { transform: "translateX(-2%)", opacity: 1, offset: .84 }, { transform: "translateX(-60%)", opacity: 0 }], t);
    setTimeout(() => c.remove(), o.ms);
  };
  const TEMPS = {
    pluie: { g: [[190, 11, 400, "#8fb2e4", .6], [120, 17, 520, "#c3dafa", .75]], d: [[46, 28, 720, "#eef5ff", .8]], p: .2, flac: "#cfe2ff" },
    deluge: { g: [[300, 14, 520, "#86a8dc", .6], [190, 21, 660, "#b9d3f6", .75]], d: [[90, 34, 880, "#eef5ff", .8]], p: .34, flac: "#cfe2ff" },
    grele: { g: [[90, 3, 360], [64, 5, 430]], d: [[26, 7, 560]], p: .2 },
    neige: { g: [[150, 1, 24], [120, 2, 34]], d: [[70, 3, 50], [26, 5, 68]] },
    sable: { g: [[170, 9, 400, "#d9ab62", .8], [100, 18, 520, "#f3d59a", .8]], d: [[54, 34, 720, "#fff0c9", .75]] },
    soleil: { mote: ["#fff3c4", 22], rai: "255,232,160" }, canicule: { mote: ["#ffb057", 44], rai: "255,176,92" }, vent: { fil: 20 }
  };
  const pinceau = (w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d")); return c; };
  const GRELON = { 2: ["ww", "wb"], 3: ["wwb", "wbb", "bbe"], 5: [".kkk.", "kwwbk", "kwbbk", "kbbek", ".kkk."], 7: ["..kkk..", ".kwwwk.", "kwwwwbk", "kwwwbbk", "kwbbbek", ".kbeek.", "..kkk.."] }, FLOCON = { 1: ["w"], 2: ["ww", "ww"], 3: ["bwb", "www", "bwb"], 5: ["bwwb", "wwww", "wwww", "bwwb"] }, TG = { w: "#ffffff", b: "#bfdcf2", e: "#8fb7dc", k: "#4f7199" };
  const grille = l => pinceau(l[0].length, l.length, x => l.forEach((r, j) => [...r].forEach((q, i) => { if (TG[q]) { x.fillStyle = TG[q]; x.fillRect(i, j, 1, 1); } })));
  const grelon = (l, p) => { const n = l.length * 3, w = l.length; return pinceau(w + Math.ceil(n * p), n + w, x => { x.fillStyle = "#e6f3ff"; for (let i = 0; i < n; i++) { x.globalAlpha = .5 * (i / n) ** 1.5; x.fillRect(Math.round((n - i) * p + w * .2), i, Math.ceil(w * .6), 1); } x.globalAlpha = 1; x.drawImage(grille(l), 0, n); }); };
  const temps = (scn, met, k, px) => {
    if (met._k === k) return;
    met._k = k; scn.querySelectorAll(".tps").forEach(c => c.remove()); met.replaceChildren();
    const R = TEMPS[k];
    if (!R) return;
    const W = Math.ceil(met.clientWidth / px), H = Math.ceil(met.clientHeight / px), al = (a, b) => a + Math.random() * (b - a), dens = Math.max(.5, Math.min(2, W * H / 190000)) / (LENT ? 2 : 1), eau = k === "pluie" || k === "deluge";
    if (!W || !H) { met._k = ""; return; }
    const C = [0, 1].map(() => { const c = pinceau(W, H, () => {}); c.className = "tps"; return c; }), X = C.map(c => c.getContext("2d")), eclats = [];
    scn.insertBefore(C[0], scn.querySelector(".mon")); met.append(C[1]);
    const trait = (L, p, col) => pinceau(Math.ceil(L * p) + 1, L, x => { x.fillStyle = col; for (let i = 0; i < L; i++) { x.globalAlpha = (i + 1) / L; x.fillRect(Math.round((L - 1 - i) * p), i, 1, 1); } });
    const file = (L, col) => pinceau(L, 1, x => { x.fillStyle = col; for (let i = 0; i < L; i++) { x.globalAlpha = 1 - i / L; x.fillRect(i, 0, 1, 1); } });
    const remet = (g, tot) => {
      const q = g.q, loin = al(0, 1);
      if (eau || k === "grele") { q.sol = H * (g.z ? al(.8, 1.15) : .4 + .6 * loin); q.y = tot ? al(-.2, 1) * q.sol : al(-60, -10); q.x = al(0, W + H * R.p) ; q.b = 0; }
      if (k === "neige") { q.y = tot ? al(0, H) : -4; q.x = al(-10, W + 20); q.f = al(0, 6.3); q.a = al(5, 16); }
      if (k === "sable") { q.y = al(0, H); q.x = tot ? al(0, W) : W + al(4, 60); q.f = al(0, 6.3); }
      if (R.mote) { q.y = tot ? al(0, H) : H + 3; q.x = al(0, W); q.f = al(0, 6.3); q.v = al(.6, 1.3); }
      if (R.fil) { q.y = al(.06, .9) * H; q.x = tot ? al(-.3, 1) * W : al(-.5, -.05) * W; q.f = al(0, 6.3); q.v = al(.8, 1.3); q.h = al(4, 13); }
    };
    const G = [];
    const ajoute = (n, o) => { for (let i = 0; i < Math.round(n * dens); i++) { const g = { ...o, q: {} }; remet(g, 1); G.push(g); } };
    [R.g || [], R.d || []].forEach((l, z) => l.forEach(([n, t, v, col, a]) => ajoute(n, { z, v, a: a || 1, t, im: eau ? trait(t, R.p, col) : k === "sable" ? file(t, col) : k === "grele" ? grelon(GRELON[t], R.p) : grille(FLOCON[t]), nu: k === "grele" && grille(GRELON[t]) })));
    if (R.mote) ajoute(R.mote[1], { z: 1, mote: 1 });
    if (R.fil) ajoute(R.fil, { z: 1, fil: 1 });
    const nues = k === "sable" ? Array.from({ length: 5 }, (_, i) => ({ x: al(0, W), y: H * (.1 + i * .2), v: al(70, 150), im: pinceau(Math.round(W * .5), Math.round(H * .3), x => { const w = W * .5, h = H * .3; x.fillStyle = "#dcb273"; for (let j = 0; j < 26; j++) { const r = al(.12, .34) * h, a = al(0, 6.3), d = al(0, 1); x.globalAlpha = .07; x.beginPath(); x.ellipse(w / 2 + Math.cos(a) * d * w * .34, h / 2 + Math.sin(a) * d * h * .24, r * 1.9, r * .7, 0, 0, 7); x.fill(); } }) })) : [];
    let der = 0, t = 0;
    const peins = T => {
      if (!C[1].isConnected || met._k !== k) return;
      requestAnimationFrame(peins);
      const d = Math.min(.05, der ? (T - der) / 1000 : .016); der = T; t += d;
      X.forEach(x => { x.globalAlpha = 1; x.clearRect(0, 0, W, H); });
      nues.forEach(n => { n.x -= n.v * d; if (n.x < -W * .5) n.x = W; X[1].drawImage(n.im, Math.round(n.x), Math.round(n.y - H * .1)); });
      if (R.rai) for (let i = 0; i < 5; i++) {
        const x = X[1], a = .1 + .07 * Math.sin(t * (.35 + i * .09) + i * 1.9), h = W * (.98 - i * .17) + Math.sin(t * .16 + i) * 9, l = W * (.05 + (i * 37 % 5) * .012), g = x.createLinearGradient(h, 0, h - H * .7, H);
        g.addColorStop(0, `rgba(${R.rai},${a * 1.9})`); g.addColorStop(.85, `rgba(${R.rai},0)`); x.fillStyle = g; x.beginPath(); x.moveTo(h, -2); x.lineTo(h + l, -2); x.lineTo(h + l * 1.9 - H * .7, H); x.lineTo(h - l * .6 - H * .7, H); x.fill();
      }
      G.forEach(g => {
        const q = g.q, x = X[g.z];
        x.globalAlpha = g.a || 1;
        if (eau) {
          q.y += g.v * d; q.x -= g.v * R.p * d;
          if (q.y >= q.sol) { if (!g.z) eclats.push({ x: q.x, y: q.sol, t: 0, r: .6 + q.sol / H }); return remet(g); }
          x.drawImage(g.im, Math.round(q.x), Math.round(q.y - g.t));
        } else if (k === "grele") {
          if (!q.b) { q.y += g.v * d; q.x -= g.v * R.p * d; if (q.y >= q.sol) { q.b = .001; q.u = al(-26, 14); q.s = al(5, 11) * g.t / 3; } }
          else { q.b += d * 2.6; q.x += q.u * d; q.y = q.sol - q.s * Math.abs(Math.sin(q.b * 3.14)) * (q.b > 1 ? .4 : 1); if (q.b > 2) { for (let i = 0; i < 3; i++) eclats.push({ x: q.x + i, y: q.sol, t: 0, vx: al(-22, 22), g: 1 }); return remet(g); } }
          x.drawImage(q.b ? g.nu : g.im, Math.round(q.x), Math.round(q.y - (q.b ? g.t : g.t * 4)));
        } else if (k === "neige") {
          q.y += g.v * d; q.f += d * 1.5; if (q.y > H + 4) return remet(g);
          q.x -= g.v * .25 * d; x.drawImage(g.im, Math.round(q.x + Math.sin(q.f) * q.a), Math.round(q.y));
        } else if (k === "sable") {
          q.x -= g.v * d; if (q.x < -g.t) return remet(g);
          x.drawImage(g.im, Math.round(q.x), Math.round(q.y + Math.sin(q.x * .02 + q.f) * 7));
        } else if (g.mote) {
          q.y -= 13 * q.v * d; q.f += d; if (q.y < -3) return remet(g);
          x.globalAlpha = .35 + .35 * Math.sin(q.f * 1.7); x.fillStyle = R.mote[0]; const s = q.v > 1.1 ? 2 : 1; x.fillRect(Math.round(q.x + Math.sin(q.f) * 8), Math.round(q.y), s, s);
        } else {
          q.x += W * .62 * q.v * d; if (q.x > W * 1.35) return remet(g);
          x.fillStyle = "#f2fffb"; const L = Math.round(W * .2 * q.v); for (let i = 0; i < L; i++) { const a = q.x - i; x.globalAlpha = .6 * (1 - i / L); x.fillRect(Math.round(a), Math.round(q.y + Math.sin(a * .018 + q.f) * q.h), 1, 1); }
        }
      });
      const x = X[0];
      for (let i = eclats.length - 1; i >= 0; i--) {
        const e = eclats[i]; e.t += d * (e.g ? 3 : 5.5);
        if (e.t >= 1) { eclats.splice(i, 1); continue; }
        x.globalAlpha = .6 * (1 - e.t);
        if (e.g) { x.fillStyle = "#e8f5ff"; x.fillRect(Math.round(e.x + e.vx * e.t), Math.round(e.y - Math.sin(e.t * 3.14) * 4), 1, 1); continue; }
        x.fillStyle = R.flac; const w = Math.round((1 + e.t * 4) * e.r), X0 = Math.round(e.x), Y0 = Math.round(e.y);
        x.fillRect(X0 - w, Y0, 1, 1); x.fillRect(X0 + w, Y0, 1, 1); const c = w > 2 ? 2 : 1; x.fillRect(X0 - w + c, Y0 + 1, (w - c) * 2 + 1, 1); x.fillRect(X0 - w + c, Y0 - 1, (w - c) * 2 + 1, 1);
        if (e.t < .5) { const h = Math.round(3 * e.t * 2); x.fillRect(X0 - 1 - h, Y0 - 1 - h, 1, 1); x.fillRect(X0 + 1 + h, Y0 - 1 - h, 1, 1); }
      }
    };
    if (!calme.matches) requestAnimationFrame(peins);
  };
  return { temps, cle, charge, sprite, icone, sol, roche, decor, deux, PR, PR2, vise, portrait, affine, entaille, LIEUX };
};
