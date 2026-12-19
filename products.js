// ADD PRODUCTS HERE. id:[name,material,price,badge,imgSlug]  (imgSlug = file in src/img/ without .jpg; else art key)
const PR={
aurea:['Aurea Pendant Necklace','18k Gold Plated Brass',4990,'New in','aurea'],
gota:['Gota Dome Earrings','18k Gold Vermeil',3490,'Back in stock','gota'],
terra:['Terra Glaze Drop Earrings','Gold Plated & Hand-Glazed Ceramic',5990,'New in','terra'],
marea:['Marea Hammered Cuff','18k Gold Plated Brass',6490,'Back in stock','marea'],
marble:['Resino Marble Bangle Set','Hand-Poured Resin, Set of 3',2990,'New in','marble'],
stack:['Amber Resin Bangle Stack','18k Gold Plated Brass & Hand-Poured Resin, Set of 4',3990,'New in','stack'],
tiger:['Tigre Wrap Ring','18k Gold Vermeil, Tiger Eye & Lab Grown Diamonds',8490,'New in','tiger'],
hearts:['Trio Heart Charm Necklace','18k Gold Plated Brass & Crystal',5490,'New in','hearts'],
fiore:['Fiore Charm Necklace','18k Gold Vermeil, Citrine & Sky Topaz',6990,'New in','fiore'],
nodo:['Nodo Knot Hoop Earrings','18k Gold Vermeil',7490,'New in','nodo'],
baroque:['Baroque Pearl Bracelet Set','18k Gold Vermeil & Baroque Pearls',5990,'New in','baroque'],
onda:['Onda Spiral Stud Earrings','18k Gold Vermeil',4490,'Collection','onda'],
ripple:['Lume Ripple Earrings','18k Gold Plated Brass',3990,'Collection','ripple'],
favo:['Favo Honeycomb Pendant Necklace','18k Gold Vermeil & Cubic Zirconia',6490,'Collection','favo'],
doppio:['Doppio Link Layered Necklace','18k Gold Vermeil & Pavé Zirconia',8990,'Collection','doppio'],
petalo:['Petalo Sculpted Cuff','18k Gold Plated Brass',5490,'Collection','petalo'],
conchiglia:['Conchiglia Shell & Pearl Drops','18k Gold Vermeil, Freshwater Pearls & Shell',7990,'Collection','conchiglia'],
umber:['Umber Resin Bangle Trio','Hand-Poured Resin, Set of 3',3490,'Collection','umber'],
duo:['Chiodo & Stone Bangle Duo','18k Gold Vermeil & Cubic Zirconia, Set of 2',6990,'Collection','duo'],
eclipse:['Eclipse Onyx Cuff Ring','18k Gold Vermeil & Black Onyx',6490,'New in','eclipse'],
sinuosa:['Sinuosa Wave Ring','18k Gold Plated Brass',3490,'New in','sinuosa'],
martello:['Martello Hammered Shield Ring','18k Gold Plated Brass',3990,'New in','martello'],
rugiada:['Rugiada Charm Band Ring','18k Gold Plated Brass & Crystal',4290,'New in','rugiada'],
fili:['Fili Wire Loop Ring','18k Gold Plated Brass',2990,'New in','fili']};
// Row 1 (Fine jewelry made responsibly) and the New in row: lists of ids
const R1=['aurea','gota','terra','marea','marble','aurea','gota','terra'];
const NEW=['stack','tiger','hearts','fiore','nodo','baroque','stack','tiger','hearts'];
// Best sellers page: mixed order + category per product
const BS=['hearts','nodo','tiger','aurea','baroque','terra','fiore','stack','marea','gota','marble'];
const CT={aurea:'Necklaces',hearts:'Necklaces',fiore:'Necklaces',gota:'Earrings',terra:'Earrings',nodo:'Earrings',tiger:'Rings',marea:'Bracelets',marble:'Bracelets',stack:'Bracelets',baroque:'Bracelets',onda:'Earrings',ripple:'Earrings',conchiglia:'Earrings',favo:'Necklaces',doppio:'Necklaces',petalo:'Bracelets',umber:'Bracelets',duo:'Bracelets',eclipse:'Rings',sinuosa:'Rings',martello:'Rings',rugiada:'Rings',fili:'Rings'};
const RG=['eclipse','sinuosa','martello','rugiada','fili'];
const CO=['onda','favo','petalo','conchiglia','doppio','umber','ripple','duo'];
