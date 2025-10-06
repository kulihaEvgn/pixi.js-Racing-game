import * as p2 from 'p2';

export class PhysicsWorld {
  world: p2.World;
  private material: p2.Material;

  constructor() {
    // Создаем мир с гравитацией (по Y вниз)
    this.world = new p2.World({
      gravity: [0, 0], // Отключаем гравитацию, так как у нас горизонтальный гонки
    });

    // Настраиваем материал для коллизий
    this.material = new p2.Material();
    const contactMaterial = new p2.ContactMaterial(this.material, this.material, {
      friction: 0.3,
      restitution: 0.3,
    });
    this.world.addContactMaterial(contactMaterial);
  }

  // Метод для обновления физического мира
  update(deltaTime: number) {
    // Конвертируем дельту времени из мс в секунды
    this.world.step(1 / 60, deltaTime / 1000, 10);
  }

  // Создание физического тела для машины игрока
  createCarBody(x: number, y: number, width: number, height: number): p2.Body {
    const body = new p2.Body({
      mass: 1,
      position: [x, y],
      angle: 0,
      type: p2.Body.DYNAMIC,
    });

    // Создаем форму для машины (прямоугольник)
    const shape = new p2.Box({ width, height });
    shape.material = this.material;
    body.addShape(shape);

    // Уменьшаем демпфирование для более реалистичного движения
    body.damping = 0.7;
    body.angularDamping = 0.8;

    this.world.addBody(body);
    return body;
  }

  // Создание статического тела для границ дороги
  createBorder(x: number, y: number, width: number, height: number): p2.Body {
    const body = new p2.Body({
      position: [x, y],
      type: p2.Body.STATIC,
    });

    const shape = new p2.Box({ width, height });
    shape.material = this.material;
    body.addShape(shape);

    this.world.addBody(body);
    return body;
  }

  // Применение силы к машине
  applyCarForce(body: p2.Body, direction: 'left' | 'right', force: number) {
    if (direction === 'left') {
      body.applyForce([-force, 0], [0, 0]);
      body.angularVelocity = -2; // Наклон влево
    } else {
      body.applyForce([force, 0], [0, 0]);
      body.angularVelocity = 2; // Наклон вправо
    }

    // Ограничиваем максимальную скорость
    const maxSpeed = 15;
    const vel = body.velocity;
    const speed = Math.sqrt(vel[0] * vel[0] + vel[1] * vel[1]);
    if (speed > maxSpeed) {
      vel[0] = (vel[0] / speed) * maxSpeed;
      vel[1] = (vel[1] / speed) * maxSpeed;
      body.velocity = vel;
    }
  }

  // Остановка машины (для плавного замедления)
  applyCarBrake(body: p2.Body) {
    body.velocity[0] *= 0.9;
    body.angularVelocity *= 0.8;

    // Возвращаем машину в горизонтальное положение
    if (Math.abs(body.angle) > 0.1) {
      body.angle = body.angle * 0.9;
    } else {
      body.angle = 0;
    }
  }
}
