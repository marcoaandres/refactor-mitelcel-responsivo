export const parseConsumoGb = (mbToParse: number): string => { 

    if(mbToParse < 1024){
        return Math.round(mbToParse) + " MB";
    }
    const consumogb: string = (mbToParse / 1024).toFixed(1);
    const  numero = Math.floor((parseFloat(consumogb) * 10) % 10); 
    const consumoInt = Number(consumogb);

    if (numero === 0) {
        return Math.floor(parseFloat(consumogb)) + " GB"; 
    } else {
        return consumoInt.toFixed(1) + " GB"; 
    }
}
