export function getHealthStatus(hero) {

    const { health } = hero;

    if (health > 50) return 'healthy';
    if (health >= 15) return 'wounded';
    return 'critical';
}

