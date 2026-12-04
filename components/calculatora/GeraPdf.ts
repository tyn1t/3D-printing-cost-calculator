
import { jsPDF } from "jspdf";

interface ResultadoPDF {
    nomeProjeto: string;
    custoMaterial: number;
    custoFilamento: number;
    custoPorGrama: number;
    custoPerda: number;
    custoEnergia: number;
    custoTotal: number;
    valorTaxa: number;
    precoVenda: number;
    lucroLiquido: number;
    tempoImpressao: number;
    margemLucro: number;
}

export function gerarPDF(resultado: ResultadoPDF) {

    const pdf = new jsPDF();

    const moeda = (valor: number) =>
        valor.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

    pdf.setFontSize(20);
    pdf.text("Relatorio de Impressao 3D", 20, 20);

    pdf.setFontSize(12);

    pdf.text("CUSTOS DE PRODUCAO", 20, 40);

    pdf.text(`Nome do Projeto: ${resultado.nomeProjeto}`, 20, 50);
    pdf.text(
        `Custo Material: ${moeda(resultado.custoMaterial)}`,
        20, 60
    );

    pdf.text(
        `Custo do filamento: ${moeda(resultado.custoFilamento)}`,
        20, 70
    );

    pdf.text(
        `Custo por grama: ${moeda(resultado.custoPorGrama)}`,
        20, 80
    );

    pdf.text(
        `Perda de material: ${moeda(resultado.custoPerda)}`,
        20, 90
    );

    pdf.text(
        `Energia eletrica: ${moeda(resultado.custoEnergia)}`,
        20, 100
    );

    pdf.text(
        `Tempo de impressao: ${resultado.tempoImpressao} horas`,
        20,105
    );

    pdf.text(
        `Custo total: ${moeda(resultado.custoTotal)}`,
        20, 110
    );

    pdf.text("RESULTADO DA VENDA", 20, 125);

    pdf.text(
        `Taxa marketplace: ${moeda(resultado.valorTaxa)}`,
        20, 135
    );

    pdf.text(
        `Margem de lucro: ${resultado.margemLucro}%`,
        20, 145
    );

    pdf.text(
        `Preco de venda: ${moeda(resultado.precoVenda)}`,
        20, 155
    );

    pdf.setFontSize(16);

    pdf.text(
        `Lucro liquido: ${moeda(resultado.lucroLiquido)}`,
        20, 175
    );

    pdf.save("relatorio-impressao-3d.pdf");
}
