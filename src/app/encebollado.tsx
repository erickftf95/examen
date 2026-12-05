import RecipeScreen from "../RecipeScreen";

export default function EncebolladoScreen() {
  return (
    <RecipeScreen
      title="     Encebollado"
      image={{
        uri: "  https://storage.googleapis.com/fitia_recipe_images/EC-R-V-00000007%2Fv4%2Frect.jpeg",
      }}
      ingredients={["500 g de albacora o bonito fresco", "500 g de yuca pelada y troceada", "2 tomates maduros",
        "1 cebolla colorada grande", "1 cucharadita de comino molido", "Cilantro fresco al gusto", "Sal y pimienta"]}
      steps={[
        "Cocinar la yuca en agua con sal hasta que esté tierna. ",
        "Preparar un sofrito con tomate, cebolla, comino y cilantro. ",
        "Añadir el pescado troceado y caldo suficiente. ",
        "Cocinar a fuego medio 15 minutos. ",
        "Servir caliente con el curtido de cebolla y los chifles."
      ]}
    />
  );
}