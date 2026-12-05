import RecipeScreen from "../RecipeScreen";

export default function ArrozScreen() {
  return (
    <RecipeScreen
      title="     Arroz con pollo"
      image={{
        uri: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1000&q=80",
      }}
      ingredients={["3 Tazas Arroz", "2 Tazas Pollo desmechado", "1/2 Taza Arvejas cocidas",
        "2 Cucharaditas Aceite Vegetal", "1/2 Taza Cebolla Perla, picada en tiras", "1/2 Taza Pimiento Verde cortado en tiras cortado en tiras",
        "1/2 Taza Zanahoria cortada en cubos pequeños cortada en cubos pequeños", "2 sobres de Caldo MAGGI® con achiote en polvo",
        "2 Cucharadas Cilantro finamente picado finamente picado", "4 Porciones Plátano Maduro frito frito"]}
      steps={[
        "Cocinar el arroz en una olla con caldo saborizante, achiote en polvo y reserva. Del mismo modo, una vez frío, desmenuzar la carne de pollo cocida y reserva. Hacer lo mismo con las arvejas. Una vez que estén cocidos, tenerlos listos para mezclar todo.",
        "Añadir el aceite en una olla grande y una vez caliente, agregar un sobre de caldo saborizante con achiote en polvo, la cebolla paiteña y el pimiento. Cocinar durante 4 minutos. Luego, añadir la zanahoria y continuar cocinando.",
        "Agregar el arroz cocido, el pollo desmenuzado y las arvejas cocidas en la olla con el refrito. Mezclar bien para incorporar todos los ingredientes. Dejar que se caliente y se rvir con rodajas de maduro frito como acompañamiento.",
        
      ]}
    />
  );
}