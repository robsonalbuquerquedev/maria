
"use client";

import { useState } from "react";
import { updateStockQuantity } from "../../../app/admin/estoque/actions";

interface StockColorRowProps {
  colorId: string;
  colorName: string;
  stockQuantity: number;
}

export function StockColorRow({
  colorId,
  colorName,
  stockQuantity,
}: StockColorRowProps) {
  const [quantity, setQuantity] = useState(String(stockQuantity));
  const [savedQuantity, setSavedQuantity] = useState(stockQuantity);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  async function handleSave() {
    setMessage("");
    setIsError(false);

    if (!/^\d+$/.test(quantity)) {
      setIsError(true);
      setMessage("Informe um número inteiro igual ou maior que zero.");
      return;
    }

    const parsedQuantity = Number(quantity);

    if (!Number.isSafeInteger(parsedQuantity)) {
      setIsError(true);
      setMessage("A quantidade informada é inválida.");
      return;
    }

    setIsSaving(true);

    try {
      const result = await updateStockQuantity(
        colorId,
        parsedQuantity,
      );

      setMessage(result.message);
      setIsError(!result.success);

      if (result.success) {
        setSavedQuantity(parsedQuantity);
        setQuantity(String(parsedQuantity));
      }
    } catch {
      setIsError(true);
      setMessage("Ocorreu um erro ao atualizar o estoque.");
    } finally {
      setIsSaving(false);
    }
  }

  const stockStatus =
    savedQuantity === 0
      ? {
          label: "Esgotado",
          className: "bg-red-50 text-red-700",
        }
      : savedQuantity === 1
        ? {
            label: "Última unidade",
            className: "bg-amber-50 text-amber-700",
          }
        : {
            label: "Disponível",
            className: "bg-green-50 text-green-700",
          };

  return (
    <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col items-start gap-2">
        <p className="text-sm font-medium text-[#684a50]">
          {colorName}
        </p>

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${stockStatus.className}`}
        >
          {stockStatus.label}
        </span>

        <p className="text-xs text-gray-500">
          Estoque atual: {savedQuantity}{" "}
          {savedQuantity === 1 ? "unidade" : "unidades"}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <input
          type="number"
          min="0"
          step="1"
          inputMode="numeric"
          value={quantity}
          onChange={(event) => {
            setQuantity(event.target.value);
            setMessage("");
          }}
          disabled={isSaving}
          aria-label={`Quantidade em estoque de ${colorName}`}
          className="w-24 rounded-lg border border-gray-200 px-3 py-2 text-center text-sm text-[#684a50] outline-none focus:border-[#d986a1] disabled:bg-gray-100"
        />

        <button
          type="button"
          onClick={handleSave}
          disabled={isSaving}
          className="min-w-24 rounded-lg bg-[#d986a1] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#c87591] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSaving ? "Salvando..." : "Salvar"}
        </button>
      </div>

      {message && (
        <p
          role={isError ? "alert" : "status"}
          className={`text-xs ${
            isError ? "text-red-600" : "text-green-700"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
