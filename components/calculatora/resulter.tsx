'use client';

import { gerarPDF } from "./GeraPdf";

interface ResulterCustoProps {
    nomeProjeto: string;
    custoMaterial: number;  
    custoFilamento: number;
    pesofilamento: number;
    custoPorGrama: number;
    custoPerda: number;
    custoEnergia: number;
    custoTotal: number;
    valorTaxa: number;
    precoVenda: number;
    lucroLiquido: number;
    tempoImpressao: number;
    margemLucro: number;
    GeraPDF:() => void;
}

export const CuboResultaCusto = ({
    nomeProjeto,
    custoMaterial,
    custoFilamento,
    pesofilamento,
    custoPorGrama,
    custoPerda,
    custoEnergia,
    custoTotal,
    valorTaxa,
    precoVenda,
    lucroLiquido,
    tempoImpressao,
    margemLucro,
    GeraPDF
}: ResulterCustoProps) => {

    const moeda = (valor: number) =>
        valor.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    

    return (
        <div id="result" className="bg-gray-100 mt-4 rounded-md shadow-md p-4 w-full md:w-1/2 mx-auto ">

            <h2 className="text-xl font-bold mb-4">
                Resultado da Impressão 3D
            </h2>

            {/* CUSTOS */}
            <div className="space-y-3">

                <h3 className="font-bold text-lg">
                    Custos de produção
                </h3>
                
                <div className="flex justify-start gap-2">
                    <span>Nome do projeto:</span>
                    <strong>{nomeProjeto}</strong>
                </div>

                <div className="flex justify-between">
                    <span>custoMaterial:</span>
                    <strong>{moeda(custoMaterial)}</strong>
                </div>

                <div className="flex justify-between">
                    <span>Custo do filamento:</span>
                    <strong>{moeda(custoFilamento)}</strong>
                </div>

                <div className="flex justify-between">
                    <span>peso filamento em Grama:</span>
                    <strong>{pesofilamento} g</strong>
                </div>

                <div className="flex justify-between">
                    <span>Custo por grama:</span>
                    <strong>{moeda(custoPorGrama)}</strong>
                </div>

                <div className="flex justify-between">
                    <span>Perda de material:</span>
                    <strong>{moeda(custoPerda)}</strong>
                </div>

                <div className="flex justify-between">
                    <span>Energia elétrica:</span>
                    <strong>{moeda(custoEnergia)}</strong>
                </div>

                <div className="flex justify-between">
                    <span>Tempo de impressão:</span>
                    <strong>{tempoImpressao} horas</strong>
                </div>

                <hr className="border-gray-300" />

                <div className="flex justify-between text-lg">
                    <strong>Custo total:</strong>
                    <strong>{moeda(custoTotal)}</strong>
                </div>

                {/* VENDA */}
                <h3 className="font-bold text-lg pt-3">
                    Resultado da venda
                </h3>

                <div className="flex justify-between">
                    <span>Taxa marketplace:</span>
                    <strong>{moeda(valorTaxa)}</strong>
                </div>
                <div className="flex justify-between">
                    <span>Margem de lucro desejada:</span>
                    <strong>{margemLucro}%</strong>
                </div>
                <div className="flex justify-between text-xl">
                    <strong>Preço de venda:</strong>
                    <strong className="text-blue-600">
                        {moeda(precoVenda)}
                    </strong>
                </div>
               
                <div className="bg-green-100 p-3 rounded-md">
                    <p className="text-gray-700">
                        Lucro líquido estimado
                    </p>

                    <p className="text-2xl font-bold text-green-700">
                        {moeda(lucroLiquido)}
                    </p>
                </div>

            </div>

            <div >
                <p className="gap-4 my-4">
                    <span className="text-red-400 mr-5">PDF</span>

                    <button 
                        onClick={GeraPDF}
                        className="bg-zinc-200 text-blue-400 font-extrabold rounded-2xl p-2 hover:bg-blue-100  hover:text-zinc-800" type="button">
                        Download
                    </button>
                    
                </p>
            </div>
        </div>
    );
};
