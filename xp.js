// ─── XP & STREAK SYSTEM ───────────────────────────────────
// Levels based on XP
const LEVELS = [
  { name: '🌱 Beginner',  min: 0    },
  { name: '⚡ Learner',   min: 100  },
  { name: '🔥 Coder',     min: 300  },
  { name: '💎 Advanced',  min: 600  },
  { name: '🧠 Expert',    min: 1000 },
  { name: '🏆 Sage',      min: 2000 },
]

function getLevel(xp) {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (xp >= LEVELS[i].min) return LEVELS[i].name
  }
  return LEVELS[0].name
}

function loadXPStats() {
  const userId = localStorage.getItem('codesage_user')
  if (!userId) return

  const xp     = parseInt(localStorage.getItem(`xp_${userId}`) || '0')
  const streak = parseInt(localStorage.getItem(`streak_${userId}`) || '0')
  const level  = getLevel(xp)

  document.getElementById('xp-display').textContent     = `⚡ ${xp} XP`
  document.getElementById('streak-display').textContent = `🔥 ${streak}`
  document.getElementById('level-display').textContent  = level
}

function awardXP(amount) {
  const userId = localStorage.getItem('codesage_user')
  if (!userId) return

  // Update XP
  const currentXP = parseInt(localStorage.getItem(`xp_${userId}`) || '0')
  const newXP = currentXP + amount
  localStorage.setItem(`xp_${userId}`, newXP)

  // Update streak
  const today = new Date().toDateString()
  const lastActive = localStorage.getItem(`last_active_${userId}`)
  let streak = parseInt(localStorage.getItem(`streak_${userId}`) || '0')

  if (lastActive !== today) {
    const yesterday = new Date(Date.now() - 86400000).toDateString()
    if (lastActive === yesterday) {
      streak += 1  // continued streak
    } else {
      streak = 1   // reset streak
    }
    localStorage.setItem(`streak_${userId}`, streak)
    localStorage.setItem(`last_active_${userId}`, today)
  }

  // Show toast
  showXPToast(amount)

  // Refresh display
  loadXPStats()

  // Check level up
  const oldLevel = getLevel(currentXP)
  const newLevel = getLevel(newXP)
  if (oldLevel !== newLevel) {
    setTimeout(() => showLevelUpToast(newLevel), 1000)
  }
}

function showXPToast(amount) {
  const toast = document.getElementById('xp-toast')
  if (!toast) return
  toast.textContent = `+${amount} XP ⚡`
  toast.classList.add('show')
  setTimeout(() => toast.classList.remove('show'), 2000)
}

function showLevelUpToast(level) {
  const toast = document.getElementById('xp-toast')
  if (!toast) return
  toast.textContent = `Level Up! ${level} 🎉`
  toast.style.background = 'linear-gradient(135deg, #f6c90e, #ff6b35)'
  toast.classList.add('show')
  setTimeout(() => {
    toast.classList.remove('show')
    toast.style.background = ''
  }, 3000)
}
