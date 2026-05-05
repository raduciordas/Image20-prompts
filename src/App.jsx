import { useEffect, useRef } from 'react'
import './App.css'

const GAME_WIDTH = 960
const GAME_HEIGHT = 540
const GOAL_SCORE = 180

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

function makeInitialState() {
  return {
    mode: 'start',
    score: 0,
    lives: 3,
    timer: 75,
    player: {
      x: GAME_WIDTH * 0.5,
      y: GAME_HEIGHT * 0.5,
      r: 14,
      speed: 260,
      cooldown: 0,
      invulnerability: 0,
    },
    projectiles: [],
    enemies: [],
    coins: [],
    enemySpawnIn: 1.2,
    coinSpawnIn: 2.1,
    effects: [],
    keysDown: new Set(),
  }
}

function App() {
  const canvasRef = useRef(null)
  const stateRef = useRef(makeInitialState())
  const rafRef = useRef(0)
  const lastTsRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return undefined

    const state = stateRef.current

    const spawnEnemy = () => {
      const side = Math.floor(Math.random() * 4)
      let x = 0
      let y = 0
      if (side === 0) {
        x = -24
        y = Math.random() * GAME_HEIGHT
      } else if (side === 1) {
        x = GAME_WIDTH + 24
        y = Math.random() * GAME_HEIGHT
      } else if (side === 2) {
        x = Math.random() * GAME_WIDTH
        y = -24
      } else {
        x = Math.random() * GAME_WIDTH
        y = GAME_HEIGHT + 24
      }
      const angle = Math.atan2(state.player.y - y, state.player.x - x)
      const speed = 60 + Math.random() * 70 + state.score * 0.12
      state.enemies.push({
        x,
        y,
        r: 12 + Math.random() * 6,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
      })
    }

    const spawnCoin = () => {
      state.coins.push({
        x: 46 + Math.random() * (GAME_WIDTH - 92),
        y: 58 + Math.random() * (GAME_HEIGHT - 116),
        r: 9,
      })
      if (state.coins.length > 8) state.coins.shift()
    }

    const spawnEffect = (x, y, color) => {
      state.effects.push({
        x,
        y,
        radius: 8,
        alpha: 0.9,
        color,
      })
    }

    const resetGame = () => {
      const next = makeInitialState()
      next.mode = 'playing'
      stateRef.current = next
    }

    const shoot = () => {
      if (state.player.cooldown > 0 || state.mode !== 'playing') return
      let targetX = state.player.x
      let targetY = -50
      if (state.enemies.length > 0) {
        let nearest = state.enemies[0]
        let best = Infinity
        for (const enemy of state.enemies) {
          const dx = enemy.x - state.player.x
          const dy = enemy.y - state.player.y
          const d2 = dx * dx + dy * dy
          if (d2 < best) {
            best = d2
            nearest = enemy
          }
        }
        targetX = nearest.x
        targetY = nearest.y
      }
      const angle = Math.atan2(targetY - state.player.y, targetX - state.player.x)
      state.projectiles.push({
        x: state.player.x,
        y: state.player.y,
        r: 4,
        vx: Math.cos(angle) * 430,
        vy: Math.sin(angle) * 430,
      })
      state.player.cooldown = 0.28
      spawnEffect(state.player.x, state.player.y, '#f7d57f')
    }

    const keydown = (event) => {
      if (event.repeat) return
      const key = event.key.toLowerCase()
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' ', 'p', 'r', 'f', 'w', 'a', 's', 'd'].includes(key)) {
        event.preventDefault()
      }

      if (key === 'p') {
        if (stateRef.current.mode === 'playing') stateRef.current.mode = 'paused'
        else if (stateRef.current.mode === 'paused') stateRef.current.mode = 'playing'
      }
      if (key === 'r') {
        resetGame()
      }
      if (key === 'f') {
        if (document.fullscreenElement) document.exitFullscreen()
        else canvas.requestFullscreen().catch(() => {})
      }
      if (key === 'escape' && document.fullscreenElement) {
        document.exitFullscreen()
      }
      if (key === ' ') shoot()
      stateRef.current.keysDown.add(key)
    }

    const keyup = (event) => {
      stateRef.current.keysDown.delete(event.key.toLowerCase())
    }

    const update = (dt) => {
      const s = stateRef.current
      if (s.mode !== 'playing') return

      s.timer -= dt
      s.player.cooldown = Math.max(0, s.player.cooldown - dt)
      s.player.invulnerability = Math.max(0, s.player.invulnerability - dt)

      let dx = 0
      let dy = 0
      if (s.keysDown.has('arrowleft') || s.keysDown.has('a')) dx -= 1
      if (s.keysDown.has('arrowright') || s.keysDown.has('d')) dx += 1
      if (s.keysDown.has('arrowup') || s.keysDown.has('w')) dy -= 1
      if (s.keysDown.has('arrowdown') || s.keysDown.has('s')) dy += 1

      if (dx !== 0 || dy !== 0) {
        const len = Math.hypot(dx, dy)
        s.player.x += (dx / len) * s.player.speed * dt
        s.player.y += (dy / len) * s.player.speed * dt
      }
      s.player.x = clamp(s.player.x, s.player.r, GAME_WIDTH - s.player.r)
      s.player.y = clamp(s.player.y, s.player.r + 26, GAME_HEIGHT - s.player.r)

      s.enemySpawnIn -= dt
      s.coinSpawnIn -= dt
      if (s.enemySpawnIn <= 0) {
        spawnEnemy()
        s.enemySpawnIn = Math.max(0.55, 1.2 - s.score * 0.0025)
      }
      if (s.coinSpawnIn <= 0) {
        spawnCoin()
        s.coinSpawnIn = 2.1
      }

      s.projectiles = s.projectiles
        .map((p) => ({ ...p, x: p.x + p.vx * dt, y: p.y + p.vy * dt }))
        .filter((p) => p.x > -20 && p.x < GAME_WIDTH + 20 && p.y > -20 && p.y < GAME_HEIGHT + 20)

      s.enemies = s.enemies.map((enemy) => ({
        ...enemy,
        x: enemy.x + enemy.vx * dt,
        y: enemy.y + enemy.vy * dt,
      }))

      for (let pIndex = s.projectiles.length - 1; pIndex >= 0; pIndex -= 1) {
        const p = s.projectiles[pIndex]
        for (let eIndex = s.enemies.length - 1; eIndex >= 0; eIndex -= 1) {
          const enemy = s.enemies[eIndex]
          const hit = Math.hypot(enemy.x - p.x, enemy.y - p.y) < enemy.r + p.r
          if (hit) {
            s.projectiles.splice(pIndex, 1)
            s.enemies.splice(eIndex, 1)
            s.score += 15
            spawnEffect(enemy.x, enemy.y, '#ff875f')
            break
          }
        }
      }

      for (let cIndex = s.coins.length - 1; cIndex >= 0; cIndex -= 1) {
        const coin = s.coins[cIndex]
        if (Math.hypot(coin.x - s.player.x, coin.y - s.player.y) < coin.r + s.player.r) {
          s.coins.splice(cIndex, 1)
          s.score += 5
          spawnEffect(coin.x, coin.y, '#57d3a7')
        }
      }

      if (s.player.invulnerability <= 0) {
        for (let eIndex = s.enemies.length - 1; eIndex >= 0; eIndex -= 1) {
          const enemy = s.enemies[eIndex]
          if (Math.hypot(enemy.x - s.player.x, enemy.y - s.player.y) < enemy.r + s.player.r) {
            s.enemies.splice(eIndex, 1)
            s.lives -= 1
            s.player.invulnerability = 1.1
            spawnEffect(s.player.x, s.player.y, '#ffffff')
            if (s.lives <= 0) s.mode = 'lost'
          }
        }
      }

      s.effects = s.effects
        .map((effect) => ({
          ...effect,
          radius: effect.radius + 90 * dt,
          alpha: effect.alpha - 1.4 * dt,
        }))
        .filter((effect) => effect.alpha > 0)

      if (s.score >= GOAL_SCORE) s.mode = 'won'
      if (s.timer <= 0 && s.mode === 'playing') s.mode = s.score >= GOAL_SCORE ? 'won' : 'lost'
    }

    const drawBackground = () => {
      const gradient = ctx.createLinearGradient(0, 0, 0, GAME_HEIGHT)
      gradient.addColorStop(0, '#edf8ff')
      gradient.addColorStop(0.55, '#d1e8fa')
      gradient.addColorStop(1, '#b5d3ef')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT)

      ctx.fillStyle = 'rgba(12, 76, 123, 0.12)'
      for (let i = 0; i < 9; i += 1) {
        ctx.beginPath()
        ctx.arc(140 + i * 110, 80 + (i % 2) * 70, 70, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const drawHud = (s) => {
      ctx.fillStyle = 'rgba(7, 33, 54, 0.9)'
      ctx.fillRect(0, 0, GAME_WIDTH, 30)
      ctx.fillStyle = '#f2fbff'
      ctx.font = '16px Trebuchet MS'
      ctx.fillText(`Score: ${s.score}/${GOAL_SCORE}`, 18, 20)
      ctx.fillText(`Lives: ${s.lives}`, 250, 20)
      ctx.fillText(`Time: ${Math.max(0, s.timer).toFixed(1)}s`, 360, 20)
      ctx.fillText('Move: Arrows/WASD  Shoot: Space  Pause: P  Restart: R  Fullscreen: F', 500, 20)
    }

    const draw = () => {
      const s = stateRef.current
      drawBackground()

      for (const coin of s.coins) {
        ctx.fillStyle = '#ffcf48'
        ctx.beginPath()
        ctx.arc(coin.x, coin.y, coin.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.strokeStyle = '#f2a600'
        ctx.lineWidth = 2
        ctx.stroke()
      }

      for (const enemy of s.enemies) {
        ctx.fillStyle = '#f06b69'
        ctx.beginPath()
        ctx.arc(enemy.x, enemy.y, enemy.r, 0, Math.PI * 2)
        ctx.fill()
      }

      for (const p of s.projectiles) {
        ctx.fillStyle = '#f8f5e9'
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      for (const effect of s.effects) {
        ctx.strokeStyle = effect.color
        ctx.globalAlpha = effect.alpha
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.arc(effect.x, effect.y, effect.radius, 0, Math.PI * 2)
        ctx.stroke()
        ctx.globalAlpha = 1
      }

      if (s.player.invulnerability > 0 && Math.floor(s.player.invulnerability * 14) % 2 === 0) {
        ctx.globalAlpha = 0.35
      }
      ctx.fillStyle = '#1f5f8f'
      ctx.beginPath()
      ctx.arc(s.player.x, s.player.y, s.player.r, 0, Math.PI * 2)
      ctx.fill()
      ctx.globalAlpha = 1

      drawHud(s)

      if (s.mode !== 'playing') {
        ctx.fillStyle = 'rgba(9, 29, 46, 0.62)'
        ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT)
        ctx.fillStyle = '#f8fdff'
        ctx.textAlign = 'center'
        ctx.font = 'bold 40px Cambria'
        const titleByMode = {
          start: 'Skyline Courier',
          paused: 'Paused',
          won: 'Delivery Complete',
          lost: 'Mission Failed',
        }
        ctx.fillText(titleByMode[s.mode], GAME_WIDTH / 2, 200)
        ctx.font = '22px Trebuchet MS'
        if (s.mode === 'start') {
          ctx.fillText('Collect stars and blast drones before time runs out.', GAME_WIDTH / 2, 250)
          ctx.fillText('Press Start or R to begin.', GAME_WIDTH / 2, 286)
        } else if (s.mode === 'paused') {
          ctx.fillText('Press P to resume or R to restart.', GAME_WIDTH / 2, 258)
        } else {
          ctx.fillText(`Final Score: ${s.score}`, GAME_WIDTH / 2, 252)
          ctx.fillText('Press R to play again.', GAME_WIDTH / 2, 286)
        }
        ctx.textAlign = 'start'
      }
    }

    const tick = (ts) => {
      const delta = Math.min(0.05, (ts - lastTsRef.current) / 1000 || 0)
      lastTsRef.current = ts
      update(delta)
      draw()
      rafRef.current = requestAnimationFrame(tick)
    }

    window.render_game_to_text = () => {
      const s = stateRef.current
      return JSON.stringify({
        coordinateSystem: {
          origin: 'top-left',
          xDirection: 'right',
          yDirection: 'down',
          width: GAME_WIDTH,
          height: GAME_HEIGHT,
        },
        mode: s.mode,
        goalScore: GOAL_SCORE,
        score: s.score,
        lives: s.lives,
        timer: Number(Math.max(0, s.timer).toFixed(2)),
        player: {
          x: Number(s.player.x.toFixed(1)),
          y: Number(s.player.y.toFixed(1)),
          radius: s.player.r,
          speed: s.player.speed,
          shotCooldown: Number(s.player.cooldown.toFixed(2)),
          invulnerability: Number(s.player.invulnerability.toFixed(2)),
        },
        enemies: s.enemies.map((enemy) => ({
          x: Number(enemy.x.toFixed(1)),
          y: Number(enemy.y.toFixed(1)),
          radius: Number(enemy.r.toFixed(1)),
          vx: Number(enemy.vx.toFixed(1)),
          vy: Number(enemy.vy.toFixed(1)),
        })),
        projectiles: s.projectiles.map((p) => ({
          x: Number(p.x.toFixed(1)),
          y: Number(p.y.toFixed(1)),
          radius: p.r,
        })),
        collectibles: s.coins.map((coin) => ({
          type: 'star',
          x: Number(coin.x.toFixed(1)),
          y: Number(coin.y.toFixed(1)),
          radius: coin.r,
        })),
      })
    }

    window.advanceTime = (ms) => {
      const frameMs = 1000 / 60
      const steps = Math.max(1, Math.round(ms / frameMs))
      for (let i = 0; i < steps; i += 1) update(1 / 60)
      draw()
    }

    window.startGame = () => {
      if (stateRef.current.mode === 'start') stateRef.current.mode = 'playing'
    }

    window.restartGame = () => {
      resetGame()
    }

    window.addEventListener('keydown', keydown)
    window.addEventListener('keyup', keyup)
    rafRef.current = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('keydown', keydown)
      window.removeEventListener('keyup', keyup)
      delete window.render_game_to_text
      delete window.advanceTime
      delete window.startGame
      delete window.restartGame
    }
  }, [])

  return (
    <main className="gamePage">
      <h1>Skyline Courier</h1>
      <p className="subtitle">Arcade survival delivery run</p>
      <canvas
        ref={canvasRef}
        width={GAME_WIDTH}
        height={GAME_HEIGHT}
        className="gameCanvas"
      />
      <div className="actions">
        <button id="start-btn" type="button" onClick={() => window.startGame?.()}>
          Start
        </button>
        <button type="button" onClick={() => window.restartGame?.()}>
          Restart
        </button>
      </div>
    </main>
  )
}

export default App
