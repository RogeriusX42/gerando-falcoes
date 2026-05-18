player.onChat("posicionar_agente", function(){
    agent.teleportToPlayer();
})

player.onChat("mover_agente", function(){
    agent.move(FORWARD, 5);
    agent.move(LEFT, 5);
    agent.move(BACK, 5);
    agent.move(RIGHT, 5);
})

player.onChat("mover_agente_v2", function () {
    agent.move(FORWARD, 5);
    agent.move(UP, 5);
    agent.move(LEFT, 5);
    agent.move(BACK, 5);
    agent.move(DOWN, 5);
    agent.move(RIGHT, 5);
})

let quantidade_de_movimento = 10; 

player.onChat("mover_agente_v3", function () {
    agent.move(FORWARD, quantidade_de_movimento);
    loops.pause(100);
    agent.move(UP, quantidade_de_movimento);
    loops.pause(100);
    agent.move(LEFT, quantidade_de_movimento);
    loops.pause(100);
    agent.move(BACK, quantidade_de_movimento);
    loops.pause(100);
    agent.move(DOWN, quantidade_de_movimento);
    loops.pause(100);
    agent.move(RIGHT, quantidade_de_movimento);
})


player.onChat("colocar_itens", function(){
    agent.setItem(DIAMOND, 50, 1);
    agent.setItem(EMERALD, 50, 2);
    agent.setItem(COAL, 50, 3);
    agent.setItem(GOLD_INGOT, 50, 4);
    agent.setItem(IRON_INGOT, 50, 5);
    
})

player.onChat("dropar_itens", function(){
    agent.move(FORWARD, 5);
    agent.drop(LEFT, 1, 10);
    agent.drop(RIGHT, 1, 10);
    agent.move(FORWARD, 5);
    agent.drop(LEFT, 1, 10);
    agent.drop(RIGHT, 1, 10);
    agent.move(BACK, 10);
})

player.onChat("mover_e_voltar", function(){
    agent.move(FORWARD, 5);
    loops.pause(200);
    agent.move(FORWARD, 5);
    loops.pause(200);
    agent.move(BACK, 5);
    loops.pause(200);
    agent.move(BACK, 5);
    loops.pause(200);
})

player.onChat("mover_e_coletar", function () {
    agent.move(FORWARD, 5);
    loops.pause(200);
    agent.collectAll();
    agent.move(FORWARD, 5);
    loops.pause(200);
    agent.collectAll();
    agent.move(BACK, 5);
    loops.pause(200);
    agent.move(BACK, 5);
    loops.pause(200);
})

player.onChat("popular_inventario", function(){

})

player.onChat("mover_quadrado", function(){
    // Avançar 
    
    for(let i = 0; i < 10; i++){
        agent.move(FORWARD, 1);
        for(let j = 0; j < 10; j++){
            agent.move(RIGHT, 1);
            agent.collectAll();
        }
        agent.move(LEFT, 10);
    }

    // Voltar 
    agent.move(BACK, 10);

    
})