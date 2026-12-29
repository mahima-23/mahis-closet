export const CATEGORIES=["Tops","Shirts","T-shirts","Dresses","Ethnic wear","Jackets","Skirts","Shorts","Skorts","Jeans","Pants","Trousers","Gym pants","Track pants","Footwear","Bags","Accessories"];
export const OCCASIONS=["Casual","Office","Party","Gym","Festive","Travel"];
export const SEASONS=["All season","Summer","Monsoon","Winter"];
export const UPPER=["Tops","Shirts","T-shirts"];
export const LOWER=["Skirts","Shorts","Skorts","Jeans","Pants","Trousers","Gym pants","Track pants"];

// Simple drawings used for the made-up test clothes, so no photos live in the repo
const SHAPES={top:"M30 20L45 14Q50 24 55 14L70 20L84 38L72 46L67 40V84H33V40L28 46L16 38Z",
dress:"M38 14Q50 28 62 14L66 38L80 88H20L34 38Z",skirt:"M34 25H66L82 80H18Z",
shorts:"M28 25H72L80 70H55L50 46L45 70H20Z",pants:"M30 12H70L74 90H56L50 40L44 90H26Z",
shoe:"M14 55L34 45Q48 66 86 66V78H14Z",bag:"M22 40H78L84 84H16ZM36 40Q36 16 50 16T64 40H58Q58 22 50 22T42 40Z",
ring:"M50 18A32 32 0 1 0 50 82A32 32 0 1 0 50 18ZM50 30A20 20 0 1 1 50 70A20 20 0 1 1 50 30Z"};
const shapeFor=c=>["Dresses","Ethnic wear"].includes(c)?"dress":c==="Skirts"?"skirt":["Shorts","Skorts"].includes(c)?"shorts":LOWER.includes(c)?"pants":c==="Footwear"?"shoe":c==="Bags"?"bag":c==="Accessories"?"ring":"top";
export const art=(c,color)=>"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path fill="${color}" stroke="#3b0a22" stroke-width="1" d="${SHAPES[shapeFor(c)]}"/></svg>`);

export const COLORS={White:"#ffffff",Black:"#26262b",Grey:"#9a9aa2",Beige:"#d9c3a0",Brown:"#7a4a30",Denim:"#5578a8",Pink:"#f472a8",Red:"#c2274b",Orange:"#d9734a",Yellow:"#f2c94c",Green:"#4f8a62",Purple:"#8e6bbf"};
const ROWS="White tee,T-shirts,White,Casual;Black tee,T-shirts,Black,Casual;Pink baby tee,T-shirts,Pink,Casual;Wrap top,Tops,Red,Party;Satin cami,Tops,Beige,Party;Knit top,Tops,Green,Office;Workout tank,Tops,Black,Gym;Oxford shirt,Shirts,White,Office;Striped shirt,Shirts,Denim,Office;Linen shirt,Shirts,Orange,Travel;Slip dress,Dresses,Black,Party;Sundress,Dresses,Yellow,Casual;Kurta set,Ethnic wear,Pink,Festive;Anarkali,Ethnic wear,Purple,Festive;Denim jacket,Jackets,Denim,Casual;Blazer,Jackets,Beige,Office;Pleated skirt,Skirts,Black,Office;Midi skirt,Skirts,Pink,Party;Linen shorts,Shorts,Beige,Travel;Denim shorts,Shorts,Denim,Casual;Tennis skort,Skorts,White,Casual;Straight jeans,Jeans,Denim,Casual;Black jeans,Jeans,Black,Party;Wide pants,Pants,Brown,Travel;Formal trousers,Trousers,Grey,Office;Cream trousers,Trousers,Beige,Office;Training tights,Gym pants,Black,Gym;Joggers,Track pants,Grey,Travel;White sneakers,Footwear,White,Casual;Running shoes,Footwear,Pink,Gym;Block heels,Footwear,Beige,Party;Loafers,Footwear,Brown,Office;Mini tote,Bags,Beige,Casual;Sling bag,Bags,Black,Party;Hoop earrings,Accessories,Yellow,Party;Watch,Accessories,Brown,Office;Jhumkas,Accessories,Yellow,Festive";
export const DEMO=ROWS.split(";").map((row,i)=>{const[name,category,color,occasion]=row.split(",");
return{id:"demo"+i,name,category,color,occasion,season:"All season",image:art(category,COLORS[color]),wears:i%4,fav:i%5===0,laundry:false};});
