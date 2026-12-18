//
// This is only a SKELETON file for the 'Tournament' exercise. It's been provided as a
// convenience to get you started writing code faster.
//@ts-check

export const addTeam= (teams,team) =>{
  teams[team]={
  name:team,
  partidas:0,
  vitorias:0,
  derrotas:0,
  empates:0,
  pontos:0
  }
} 

export const mecanica=(jogo,teams)=>{
  let moves=jogo.split(';');
  if(teams[moves[0]]===undefined)addTeam(teams,moves[0]);
  if(teams[moves[1]]===undefined)addTeam(teams,moves[1]);

  const casa=teams[moves[0]];
  const fora=teams[moves[1]];

    switch(moves[2]){
      case 'win': 
        casa.vitorias++;
        casa.pontos+=3;
        casa.partidas++;
        fora.partidas++;
        fora.derrotas++;
        break;
      
      case 'loss':
        fora.vitorias++;
        fora.pontos+=3;
        fora.partidas++;
        casa.partidas++;
        casa.derrotas++;
        break;
      
      case 'draw':
        casa.partidas++;
        casa.empates++;
        casa.pontos++;
        fora.partidas++;
        fora.empates++;
        fora.pontos++;
        break;
    }
}

export const sortTeams=(a,b)=>{
  if(a[1].pontos!==b[1].pontos)return b[1].pontos-a[1].pontos;
  return a[1].name.localeCompare(b[1].name);
}

export const formatBracket = (team) => {
  return String(team.name).padEnd(31,' ')+'|'+String(team.partidas).padStart(3,' ')+' |'+String(team.vitorias).padStart(3,' ')+' |'+String(team.empates).padStart(3,' ')+' |'+String(team.derrotas).padStart(3,' ')+' |'+String(team.pontos).padStart(3,' ')

}

export const tournamentTally = (string) => {
  let teams={}
  if(string.length===0)return 'Team                           | MP |  W |  D |  L |  P';
  let jogos=string.split('\n');
  for(let jogo of jogos){
    mecanica(jogo,teams);
  }
  let res=['Team                           | MP |  W |  D |  L |  P'];
  const teste=Object.entries(teams);

  teste.sort(sortTeams);
  console.log(teste);

  teams=Object.fromEntries(teste);
  for(let equipa in teams){
    res.push(formatBracket(teams[equipa]));
  }
  return res.join('\n');
  
};
