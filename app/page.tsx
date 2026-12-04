import Image from "next/image";
import CalculatoraCusto from "@/components/calculatora/Custo";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col w-full ">
        <CalculatoraCusto />
    </main>
  );
}
