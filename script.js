async function Buscar(){
    const usuario = document.getElementById("cidade").value.trim();
    const mensagem = document.getElementById("resposta");

    if (usuario === ""){
        mensagem.textContent = "Digite o nome de uma cidade."
        return;
    }

    mensagem.textContent = `Buscando clima de: ${usuario}...`

    try{
        const urlCidade = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(usuario)}&count=1&language=pt`;
        const respostaCidade = await fetch(urlCidade);
        if(!respostaCidade.ok) throw new Error("Erro na busca da cidade");
        const dadosCidade = await respostaCidade.json();

        if(!dadosCidade.results){
        mensagem.textContent = "Cidade não encontrada"
        return
        }

        const local = dadosCidade.results[0];
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${local.latitude}&longitude=${local.longitude}&current=temperature_2m`;
        const resposta = await fetch(url);
        if (!resposta.ok)throw new Error("Erro na busca do clima");
        const dados = await resposta.json();

        mensagem.textContent = `A temperatura de ${local.name}: ${dados.current.temperature_2m} °C`
    } catch (erro){
        console.error(erro);
        mensagem.textContent = "Não foi possível buscar o clima. Tente novamente.";
    }
}