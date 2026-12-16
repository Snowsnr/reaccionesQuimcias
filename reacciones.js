"use strict";

const grupos = [
  {
    nombre: "Sales", subgrupos: [
      { id: "oxisales", nombre: "Oxisales", descripcion: "Sales cuyos aniones contienen oxígeno.", reacciones: [
        ["Fosfato de calcio", "3CaCl2 + 2Na3PO4 → Ca3(PO4)2 + 6NaCl", "Tres unidades de cloruro de calcio reaccionan con dos de fosfato de sodio. Se forma fosfato de calcio y seis unidades de cloruro de sodio.", "Doble desplazamiento (precipitación)"],
        ["Carbonato de potasio", "2KOH + CO2 → K2CO3 + H2O", "Dos unidades de hidróxido de potasio reaccionan con dióxido de carbono y forman carbonato de potasio y agua.", "Neutralización"],
        ["Sulfato de magnesio", "MgO + H2SO4 → MgSO4 + H2O", "El óxido de magnesio reacciona con ácido sulfúrico y forma sulfato de magnesio y agua.", "Neutralización"],
        ["Nitrato de potasio", "KOH + HNO3 → KNO3 + H2O", "El hidróxido de potasio neutraliza al ácido nítrico. Se forman nitrato de potasio y agua.", "Neutralización"],
        ["Cromato de bario", "BaCl2 + K2CrO4 → BaCrO4 + 2KCl", "El cloruro de bario reacciona con cromato de potasio. Se forma cromato de bario y dos unidades de cloruro de potasio.", "Doble desplazamiento (precipitación)"],
      ] },
      { id: "binarias", nombre: "Sales binarias", descripcion: "Sales formadas por dos elementos.", reacciones: [
        ["Cloruro de plata", "AgNO3 + NaCl → AgCl + NaNO3", "El nitrato de plata reacciona con cloruro de sodio. Se forma cloruro de plata y nitrato de sodio.", "Doble desplazamiento (precipitación)"],
        ["Bromuro de magnesio", "Mg + Br2 → MgBr2", "El magnesio reacciona con bromo molecular y forma bromuro de magnesio.", "Síntesis"],
        ["Yoduro de plomo (II)", "Pb(NO3)2 + 2KI → PbI2 + 2KNO3", "El nitrato de plomo dos reacciona con dos unidades de yoduro de potasio. Se forma yoduro de plomo dos y dos unidades de nitrato de potasio.", "Doble desplazamiento (precipitación)"],
        ["Sulfuro de zinc", "Zn + S → ZnS", "El zinc reacciona con azufre y forma sulfuro de zinc.", "Síntesis"],
        ["Cloruro de magnesio", "Mg + Cl2 → MgCl2", "El magnesio reacciona con cloro molecular y forma cloruro de magnesio.", "Síntesis"],
      ] },
    ],
  },
  {
    nombre: "Ácidos", subgrupos: [
      { id: "oxiacidos", nombre: "Oxiácidos", descripcion: "Ácidos que contienen oxígeno. Aquí se representa su formación a partir de óxidos.", reacciones: [
        ["Ácido bórico", "B2O3 + 3H2O → 2H3BO3", "El trióxido de diboro reacciona con tres moléculas de agua y forma dos moléculas de ácido bórico.", "Síntesis (hidratación)"],
        ["Ácido nitroso", "N2O3 + H2O → 2HNO2", "El trióxido de dinitrógeno reacciona con agua y forma dos moléculas de ácido nitroso.", "Síntesis (hidratación)"],
        ["Ácido fosforoso", "P4O6 + 6H2O → 4H3PO3", "El hexóxido de tetrafósforo reacciona con seis moléculas de agua y forma cuatro moléculas de ácido fosforoso.", "Síntesis (hidratación)"],
        ["Ácido sulfuroso", "SO2 + H2O ⇌ H2SO3", "La hidratación del dióxido de azufre en agua se representa como un equilibrio con ácido sulfuroso.", "Síntesis (hidratación)"],
        ["Ácido hipocloroso", "Cl2O + H2O → 2HClO", "El monóxido de dicloro reacciona con agua y forma dos moléculas de ácido hipocloroso.", "Síntesis (hidratación)"],
      ] },
      { id: "hidracidos", nombre: "Hidrácidos", descripcion: "Ácidos sin oxígeno. Las ecuaciones muestran la transferencia de un protón al agua.", reacciones: [
        ["Ácido fluorhídrico", "HF + H2O ⇌ H3O^+ + F^-", "El fluoruro de hidrógeno y el agua están en equilibrio con los iones hidronio y fluoruro.", "Ionización ácida"],
        ["Ácido yodhídrico", "HI + H2O → H3O^+ + I^-", "El yoduro de hidrógeno cede un protón al agua y forma los iones hidronio y yoduro.", "Ionización ácida"],
        ["Ácido bromhídrico", "HBr + H2O → H3O^+ + Br^-", "El bromuro de hidrógeno cede un protón al agua y forma los iones hidronio y bromuro.", "Ionización ácida"],
        ["Ácido clorhídrico", "HCl + H2O → H3O^+ + Cl^-", "El cloruro de hidrógeno cede un protón al agua y forma los iones hidronio y cloruro.", "Ionización ácida"],
        ["Ácido sulfhídrico", "H2S + H2O ⇌ H3O^+ + HS^-", "En la primera ionización del sulfuro de hidrógeno, el agua acepta un protón. Se establece un equilibrio con los iones hidronio e hidrogenosulfuro.", "Ionización ácida"],
      ] },
    ],
  },
  {
    nombre: "Hidróxidos", subgrupos: [
      { id: "hidroxidos", nombre: "Formación de hidróxidos", descripcion: "Compuestos con el grupo OH. Se muestran ejemplos de hidratación de óxidos y de precipitación.", reacciones: [
        ["Hidróxido de litio", "Li2O + H2O → 2LiOH", "El óxido de litio reacciona con agua y forma dos unidades de hidróxido de litio.", "Síntesis (hidratación)"],
        ["Hidróxido de estroncio", "SrO + H2O → Sr(OH)2", "El óxido de estroncio reacciona con agua y forma hidróxido de estroncio.", "Síntesis (hidratación)"],
        ["Hidróxido de bario", "BaO + H2O → Ba(OH)2", "El óxido de bario reacciona con agua y forma hidróxido de bario.", "Síntesis (hidratación)"],
        ["Hidróxido de cobre (II)", "CuSO4 + 2NaOH → Cu(OH)2 + Na2SO4", "El sulfato de cobre dos reacciona con dos unidades de hidróxido de sodio. Se forma hidróxido de cobre dos y sulfato de sodio.", "Doble desplazamiento (precipitación)"],
        ["Hidróxido de hierro (II)", "FeCl2 + 2NaOH → Fe(OH)2 + 2NaCl", "El cloruro de hierro dos reacciona con dos unidades de hidróxido de sodio. Se forma hidróxido de hierro dos y dos unidades de cloruro de sodio.", "Doble desplazamiento (precipitación)"],
      ] },
    ],
  },
  {
    nombre: "Óxidos", subgrupos: [
      { id: "no-metalicos", nombre: "Óxidos no metálicos", descripcion: "Compuestos de oxígeno con un no metal.", reacciones: [
        ["Monóxido de carbono", "C + CO2 → 2CO", "El carbono reacciona con dióxido de carbono y forma dos moléculas de monóxido de carbono.", "Síntesis"],
        ["Monóxido de nitrógeno", "N2 + O2 → 2NO", "El nitrógeno molecular reacciona con oxígeno molecular y forma dos moléculas de monóxido de nitrógeno.", "Síntesis"],
        ["Dióxido de nitrógeno", "2NO + O2 → 2NO2", "Dos moléculas de monóxido de nitrógeno reaccionan con una de oxígeno y forman dos moléculas de dióxido de nitrógeno.", "Síntesis"],
        ["Trióxido de azufre", "2SO2 + O2 → 2SO3", "Dos moléculas de dióxido de azufre reaccionan con una de oxígeno y forman dos moléculas de trióxido de azufre.", "Síntesis"],
        ["Dióxido de selenio", "Se + O2 → SeO2", "El selenio reacciona con oxígeno molecular y forma dióxido de selenio.", "Síntesis"],
      ] },
      { id: "metalicos", nombre: "Óxidos metálicos", descripcion: "Compuestos de oxígeno con un metal.", reacciones: [
        ["Óxido de magnesio", "2Mg + O2 → 2MgO", "Dos átomos de magnesio reaccionan con oxígeno molecular y forman dos unidades de óxido de magnesio.", "Síntesis y combustión"],
        ["Óxido de zinc", "2Zn + O2 → 2ZnO", "Dos átomos de zinc reaccionan con oxígeno molecular y forman dos unidades de óxido de zinc.", "Síntesis"],
        ["Óxido de hierro (III)", "4Fe + 3O2 → 2Fe2O3", "Cuatro átomos de hierro reaccionan con tres moléculas de oxígeno y forman dos unidades de óxido de hierro tres, también llamado óxido férrico.", "Síntesis"],
        ["Óxido de cobre (I)", "4Cu + O2 → 2Cu2O", "Cuatro átomos de cobre reaccionan con una molécula de oxígeno y forman dos unidades de óxido de cobre uno, también llamado óxido cuproso.", "Síntesis"],
        ["Dióxido de titanio", "Ti + O2 → TiO2", "El titanio reacciona con oxígeno molecular y forma dióxido de titanio.", "Síntesis"],
      ] },
    ],
  },
  {
    nombre: "Hidruros", subgrupos: [
      { id: "hidruros", nombre: "Hidruros metálicos", descripcion: "Compuestos en los que el hidrógeno se combina con un metal.", reacciones: [
        ["Hidruro de potasio", "2K + H2 → 2KH", "Dos átomos de potasio reaccionan con hidrógeno molecular y forman dos unidades de hidruro de potasio.", "Síntesis"],
        ["Hidruro de rubidio", "2Rb + H2 → 2RbH", "Dos átomos de rubidio reaccionan con hidrógeno molecular y forman dos unidades de hidruro de rubidio.", "Síntesis"],
        ["Hidruro de cesio", "2Cs + H2 → 2CsH", "Dos átomos de cesio reaccionan con hidrógeno molecular y forman dos unidades de hidruro de cesio.", "Síntesis"],
        ["Hidruro de estroncio", "Sr + H2 → SrH2", "El estroncio reacciona con hidrógeno molecular y forma dihidruro de estroncio.", "Síntesis"],
        ["Hidruro de bario", "Ba + H2 → BaH2", "El bario reacciona con hidrógeno molecular y forma dihidruro de bario.", "Síntesis"],
      ] },
    ],
  },
];
