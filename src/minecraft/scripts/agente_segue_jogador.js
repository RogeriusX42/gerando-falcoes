
    loops.forever(function () {

        // Positions
        let p = player.position()
        let a = agent.getPosition()

        // Calculate distance (Euclidean)
        let dx = p.getValue(Axis.X) - a.getValue(Axis.X)
        let dy = p.getValue(Axis.Y) - a.getValue(Axis.Y)
        let dz = p.getValue(Axis.Z) - a.getValue(Axis.Z)

        let distance = Math.sqrt(dx * dx + dy * dy + dz * dz)

        // Only move if agent is farther than 5 blocks
        if (distance > 5) {
            agent.teleportToPlayer()
            agent.move(FORWARD, 2)
        }

        loops.pause(500)
    })