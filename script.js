class Character {

  constructor(name, health){
    this.name = name;
    this._health = health;
  }

  takeDamage(amount){
    this._health -= amount;

    if(this._health < 0){
      this._health = 0;
    }
  }

  getHealth(){
    return this._health;
  }

  render(elementHealth, elementName){
    elementName.textContent = this.name;
    elementHealth.textContent = "HP: " + this._health;
  }
}

class Warrior extends Character{

  constructor(name, health){
    super(name, health);
  }

  attack(enemy){
    enemy.takeDamage(20);
    console.log(this.name + " used Sword Slash!");
  }
}


class Mage extends Character{

  constructor(name, health){
    super(name, health);
  }

  attack(enemy){
    enemy.takeDamage(15);
    console.log(this.name + " used Fireball!");
  }
}


const warrior = new Warrior("Warrior", 100);
const mage = new Mage("Mage", 100);

const p1Name = document.getElementById("player1-name");
const p1Health = document.getElementById("player1-health");

const p2Name = document.getElementById("player2-name");
const p2Health = document.getElementById("player2-health");


warrior.render(p1Health, p1Name);
mage.render(p2Health, p2Name);



document.getElementById("attack1")
.addEventListener("click", ()=>{

  warrior.attack(mage);

  mage.render(p2Health, p2Name);
});


document.getElementById("attack2")
.addEventListener("click", ()=>{

  mage.attack(warrior);

  warrior.render(p1Health, p1Name);
});