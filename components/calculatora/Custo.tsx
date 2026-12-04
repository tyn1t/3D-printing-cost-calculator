'use client';

import { useState } from "react";
import Input from "./Input";
import { calculatora } from "./Calculatora";
import { CuboResultaCusto } from "./resulter";
import { gerarPDF } from "./GeraPdf";



const CalculatoraCusto = () => {

    const [nomeProjeto, setNomeProjeto] = useState("");

    const [custoMaterial, setCustoMaterial] = useState("");
    const [pesofilamento, setPesoFilamento] = useState("");
    const [pesoUtilizado, setPesoUtilizado] = useState("");
    const [tempoImpressao, setTempoImpressao] = useState("");
    const [consumoEnergia, setConsumoEnergia] = useState("");
    const [precoKwh, setPrecoKwh] = useState("");
    
    const [manutencao, setManutencao] = useState("");
    const [maoDeObra, setMaoDeObra] = useState("");
    const [perdaMaterial, setPerdaMaterial] = useState("");
    const [taxaMarketplace, setTaxaMarketplace] = useState("");
    const [margemLucro, setMargemLucro] = useState("");

    const [resultado, setResultado] = useState<ReturnType<typeof calculatora> | null>(null);

    function calcularCusto() {

        const camposObrigatorios = [
            { nome: "Preço do filamento", valor: custoMaterial },
            { nome: "Peso do rolo (g)", valor: pesofilamento },
            { nome: "Peso utilizado (g)", valor: pesoUtilizado },
            { nome: "Margem de lucro", valor: margemLucro },
        ];

        const camposVazios = camposObrigatorios.filter(
            campo => campo.valor.trim() === ""
        );

        if (camposVazios.length > 0) {
            alert(
                `Preencha os seguintes campos:\n${camposVazios
                    .map(campo => campo.nome)
                    .join("\n")}`
            );
            return;
        }

        const valores = [
            custoMaterial,
            pesofilamento,
            pesoUtilizado,
            tempoImpressao,
            consumoEnergia,
            precoKwh,
            manutencao,
            maoDeObra,
            perdaMaterial,
            taxaMarketplace,
            margemLucro
        ];

        if (valores.some(valor => !Number.isFinite(Number(valor)) || Number(valor) < 0)) {
            alert("Informe apenas valores numéricos positivos ou zero.");
            return;
        }

        if (Number(custoMaterial) <= 0 || Number(pesofilamento) <= 0) {
            alert("O preço e o peso do rolo devem ser maiores que zero.");
            return;
        }

        if (Number(pesoUtilizado) <= 0) {
            alert("O peso utilizado deve ser maior que zero.");
            return;
        }

        if (Number(margemLucro) >= 100 || Number(taxaMarketplace) >= 100) {
            alert("A margem de lucro e a taxa do marketplace devem ser menores que 100%.");
            return;
        }

        if (Number(pesoUtilizado) > Number(pesofilamento)) {
            alert("O peso utilizado não pode ser maior que o peso do rolo.");
            return;
        }

        const resultadoCalculo = calculatora({
            nomeProjeto: nomeProjeto,
            custoMaterial: Number(custoMaterial),
            pesofilamento: Number(pesofilamento),
            pesoUtilizado: Number(pesoUtilizado),
            tempoImpressao: Number(tempoImpressao),
            consumoEnergia: Number(consumoEnergia),
            precoKwh: Number(precoKwh),
            manutencao: Number(manutencao),
            maoDeObra: Number(maoDeObra),
            perdaMaterial: Number(perdaMaterial),
            taxaMarketplace: Number(taxaMarketplace),
            margemLucro: Number(margemLucro),
        });
        
        document.getElementById("result");
        setResultado(resultadoCalculo);
    }

    function resetInput() {

        setCustoMaterial("");
        setConsumoEnergia("");
        setPesoFilamento("");
        setManutencao("");
        setMaoDeObra("");
        setMargemLucro("");
        setPerdaMaterial("");
        setPesoUtilizado("");
        setPrecoKwh("");
        setTaxaMarketplace("");
        setTempoImpressao("");
        
        setNomeProjeto("");
        setResultado(null);
    }  

    function geraPdf() {
        if (resultado !== null) {
            gerarPDF(resultado);
        }
    }

    return (
        <div className="flex w-full mx-auto  flex-col md:flex-row  p-4 md:p-2  gap-4 ">
                 
            <div className="flex flex-col  p-2 md:ml-4  lg:ml-8">

                <div className="flex flex-col gap-2 border-2 border-gray-300 p-4 rounded-md shadow-md mb-4">
                    <label className="font-medium text-sm text-gray-700">
                        Nome do Projeto:
                    </label>
                    <input
                        type="text"
                        className="border rounded-md p-1 outline-none focus:ring-2 border-gray-300 focus:ring-blue-500"
                        value={nomeProjeto}
                        onChange={(e) => setNomeProjeto(e.target.value)}
                        />
                </div>

                <div className="flex flex-col gap-2 border-2 border-gray-300 p-2 rounded-md shadow-md">

                    <Input
                        label="Custo do Material"
                        value={custoMaterial}
                        placeholder="R$ 40,00"
                        onChange={setCustoMaterial}
                        required
                        min={0.01}
                    />

                    <Input
                        label="Peso  filamento (g)"
                        value={pesofilamento}
                        placeholder="Ex: 100"
                        onChange={setPesoFilamento}
                        required
                        min={0.01}
                    />

                    <Input
                        label="Peso Utilizado filamento (g)"
                        value={pesoUtilizado}
                        placeholder="Ex: 100"
                        onChange={setPesoUtilizado}
                        required
                        min={0.01}
                    />

                    <Input
                        label="Tempo de Impressão (horas)"
                        value={tempoImpressao}
                        placeholder="Ex: 5"
                        onChange={setTempoImpressao}
                        required
                        min={0.01}
                    />

                    <Input
                        label="Consumo de Energia (kWh)"
                        value={consumoEnergia}
                        placeholder="Ex: 0.5"
                        onChange={setConsumoEnergia}
                        required
                        min={0.01}
                    />

                    <Input
                        label="Preço do kWh (R$)"
                        value={precoKwh}
                        placeholder="Ex: 0.90"
                        onChange={setPrecoKwh}
                        required
                        min={0.01}
                    />

                    <Input
                        label="Manutenção da impressora (R$)"
                        value={manutencao}
                        placeholder="Ex: 1.00"
                        onChange={setManutencao}
                        required
                        min={0.01}
                    />

                    <Input
                        label="Mão de obra (R$)"
                        value={maoDeObra}
                        placeholder="Ex: 3.00"
                        onChange={setMaoDeObra}
                        required
                        min={0.01}
                    />

                    <Input
                        label="Perda de material (%)"
                        value={perdaMaterial}
                        placeholder="Ex: 5"
                        onChange={setPerdaMaterial}
                        required
                        min={0.01}
                    />

                    <Input
                        label="Taxa do marketplace (%)"
                        value={taxaMarketplace}
                        placeholder="Ex: 16"
                        onChange={setTaxaMarketplace}
                        required
                        min={0.01}
                    />

                    <Input
                        label="Margem de lucro desejada (%)"
                        value={margemLucro}
                        placeholder="Ex: 30"
                        onChange={setMargemLucro}
                        required
                        min={0.01}
                    />

                    <button
                        onClick={calcularCusto}
                        className="bg-blue-500 text-white px-4 py-2 rounded"
                        

                    >
                        Calcular
                    </button>

                    <button
                        onClick={resetInput}
                        className="bg-red-500 hover:bg-red-300 text-white px-4 py-2 rounded"
                    >
                        Resetar
                    </button>

                </div>
            </div>

            {resultado !== null && (
                <CuboResultaCusto
                    nomeProjeto={nomeProjeto}
                    custoMaterial={Number(custoMaterial)}
                    custoFilamento={resultado.custoFilamento}
                    pesofilamento={resultado.pesofilamento}
                    custoEnergia={resultado.custoEnergia}
                    custoPorGrama={resultado.custoPorGrama}
                    custoTotal={resultado.custoTotal}
                    custoPerda={resultado.custoPerda}
                    valorTaxa={resultado.valorTaxa}
                    precoVenda={resultado.precoVenda}
                    lucroLiquido={resultado.lucroLiquido}
                    tempoImpressao={resultado.tempoImpressao}
                    margemLucro={resultado.margemLucro}
                    GeraPDF={geraPdf}
                />
                
               
            )}

        </div>
    );
};

export default CalculatoraCusto;