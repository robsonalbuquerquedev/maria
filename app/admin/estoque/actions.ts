
"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/supabase/admin";

interface UpdateStockResult {
  success: boolean;
  message: string;
}

export async function updateStockQuantity(
  colorId: string,
  quantity: number,
): Promise<UpdateStockResult> {
  if (
    typeof colorId !== "string" ||
    !colorId.trim() ||
    !Number.isSafeInteger(quantity) ||
    quantity < 0
  ) {
    return {
      success: false,
      message: "Informe uma quantidade inteira igual ou maior que zero.",
    };
  }

  const supabase = await requireAdmin();

  const { data, error } = await supabase
    .from("product_colors")
    .update({
      stock_quantity: quantity,
    })
    .eq("id", colorId)
    .select("id")
    .maybeSingle();

  if (error) {
    return {
      success: false,
      message: "Não foi possível atualizar o estoque.",
    };
  }

  if (!data) {
    return {
      success: false,
      message: "Cor não encontrada ou atualização não autorizada.",
    };
  }

  revalidatePath("/admin/estoque");

  return {
    success: true,
    message: "Estoque atualizado com sucesso!",
  };
}
