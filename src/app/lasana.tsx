import RecipeScreen from "../RecipeScreen";

export default function LasanaScreen() {
  return (
    <RecipeScreen
      title="      Lasaña"
      image={{
        uri: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=1000&q=80",
      }}
      ingredients={[
        "2 cucharadas de aceite de oliva",
        "100 g de tocino ahumado picado",
        "1 cebolla perla picada",
        "2 dientes de ajo picados finamente o rallados",
        "Sal y pimienta al gusto",
        "1 zanahoria picada en cuadritos (1/2 taza)",
        "1/2 rama de apio picado en cuadritos",
        "1/2 kilo de carne picada en cuadritos",
        "1/2 cucharada de orégano molido",
        "3 hojas de laurel",
        "4 tomates maduros picados o rallados",
        "150 g de pasta de tomate",
        "12 láminas de masa para lasaña cocinadas al dente (si es precocida, hervir un par de minutos con sal; si requiere cocción, retirar 2 minutos antes de lo indicado)",
        "Salsa blanca o bechamel (mantequilla, harina, leche, sal, pimienta y nuez moscada)",
        "300 g de queso mozzarella rallado",
        "150 g de queso parmesano rallado",
      ]}
      steps={[
        "Para el ragú: calienta el aceite en una olla mediana y dora el tocino; incorpora la cebolla y el ajo y sofríe bien. Salpimenta, añade la zanahoria, el apio, el orégano y el laurel, y sigue revolviendo.",
        "Agrega la carne, mezcla bien y deja cocinar. Incorpora el tomate y la pasta de tomate, baja la llama y cocina 15 minutos (si falta líquido, añade agua, caldo o vino tinto o blanco). Cocina 15 minutos más o hasta fusionar sabores; si es posible, prepáralo el día anterior.",
        "Para la salsa blanca: derrite la mantequilla en una olla mediana, agrega la harina y mezcla con batidor de varillas por 3 minutos. Añade la leche, condimenta con sal, pimienta y nuez moscada a temperatura media y revuelve hasta ver las primeras burbujas; retira y reserva.",
        "Precalienta el horno a 175 °C / 350 °F y engrasa con mantequilla la fuente refractaria.",
        "Para armar: cubre el fondo con un poco de salsa blanca, coloca 3 láminas de pasta y esparce ragú, mozzarella y parmesano. Repite las capas hasta terminar y finaliza con pasta, salsa blanca, mozzarella y parmesano.",
        "Corta un trozo de papel aluminio, pincela un lado con aceite y cubre la lasaña con el lado aceitado hacia adentro para evitar que se seque o se pegue el queso.",
        "Hornea tapada durante 30 minutos. Retira el aluminio, vuelve a meter al horno y activa el broil de 3 a 5 minutos (según la potencia del horno) hasta dorar por encima.",
        "Retira del horno y lleva a la mesa.",
      ]}
    />
  );
}