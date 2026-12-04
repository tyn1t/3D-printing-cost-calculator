
interface Calculatora {
    nomeProjeto: string;
    custoMaterial: number;
    pesofilamento: number;
    pesoUtilizado: number;
    tempoImpressao: number;
    consumoEnergia: number;
    precoKwh: number;
    manutencao: number;
    maoDeObra: number;
    perdaMaterial: number;
    taxaMarketplace: number;
    margemLucro: number;
}

export const calculatora = (props: Calculatora) => {

    const {
        nomeProjeto,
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
    } = props;
    
    // 1. Custo do filamento por grama
    const custoPorGrama = custoMaterial / pesofilamento;

    // 2. Custo do material utilizado
    const custoFilamento = custoPorGrama * pesoUtilizado;

    // 3. Custo da perda de material
    const custoPerda = custoFilamento * (perdaMaterial / 100);

    // 4. Custo da energia
    const custoEnergia = consumoEnergia * precoKwh;

    // 5. Custo total de produção
    const custoTotal =
        custoFilamento +
        custoPerda +
        custoEnergia +
        manutencao +
        maoDeObra;

    // 6. Preço de venda considerando taxas e lucro
    const taxa = taxaMarketplace / 100;
    const margem = margemLucro / 100;

    const precoVenda =
        taxa + margem < 1
            ? custoTotal / (1 - taxa - margem)
            : 0;

    // 7. Valores finais
    const valorTaxa = precoVenda * taxa;
    const lucroLiquido = precoVenda - valorTaxa - custoTotal;

    return {
        nomeProjeto,
        custoMaterial,
        custoPorGrama,
        custoFilamento,
        pesofilamento,
        custoPerda,
        custoEnergia,
        custoTotal,
        valorTaxa,
        precoVenda,
        lucroLiquido,
        tempoImpressao,
        margemLucro
    };
};
