import React, { useState, useRef } from 'react';
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';

interface Player {
  id: number;
  name: string;
  position: string;
  x: number;
  y: number;
}

interface Position {
  pos: string;
  x: number;
  y: number;
}

interface Formations {
  [key: string]: Position[];
}

interface PositionCategory {
  name: string;
  positions: string[];
}

interface PositionCategories {
  [key: string]: PositionCategory;
}

interface Coordinates {
  x: number;
  y: number;
}

interface CollapsedSections {
  [key: string]: boolean;
}

interface PlayerNames {
  korean: string[];
  world: string[];
}

const SquadBuilder: React.FC = () => {
  const [players, setPlayers] = useState<Player[]>([]);
  const [draggedPlayer, setDraggedPlayer] = useState<Player | null>(null);
  const [dragOffset, setDragOffset] = useState<Coordinates>({ x: 0, y: 0 });
  const [formation, setFormation] = useState<string>('4-3-3');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [collapsedSections, setCollapsedSections] = useState<CollapsedSections>({});
  const fieldRef = useRef<HTMLDivElement>(null);

  const formations: Formations = {
    '4-3-3': [
      { pos: 'GK', x: 50, y: 91 },
      { pos: 'LB', x: 20, y: 75 },
      { pos: 'CB', x: 40, y: 75 },
      { pos: 'CB', x: 60, y: 75 },
      { pos: 'RB', x: 80, y: 75 },
      { pos: 'CM', x: 30, y: 49 },
      { pos: 'CM', x: 50, y: 49 },
      { pos: 'CM', x: 70, y: 49 },
      { pos: 'LW', x: 9, y: 15 },
      { pos: 'ST', x: 50, y: 15 },
      { pos: 'RW', x: 91, y: 15 },
    ],
    '4-4-2': [
      { pos: 'GK', x: 50, y: 91 },
      { pos: 'LB', x: 20, y: 75 },
      { pos: 'CB', x: 40, y: 75 },
      { pos: 'CB', x: 60, y: 75 },
      { pos: 'RB', x: 80, y: 75 },
      { pos: 'LM', x: 9, y: 36 },
      { pos: 'CM', x: 40, y: 49 },
      { pos: 'CM', x: 60, y: 49 },
      { pos: 'RM', x: 91, y: 36 },
      { pos: 'ST', x: 40, y: 15 },
      { pos: 'ST', x: 60, y: 15 },
    ],
  };

  const positionCategories: PositionCategories = {
    'GK': { name: '골키퍼', positions: ['GK'] },
    'DEF': { name: '수비수', positions: ['LWB', 'LB', 'LCB', 'CB', 'RCB', 'RB', 'RWB'] },
    'DM': { name: '수비형 미드필더', positions: ['LDM', 'CDM', 'RDM'] },
    'CM': { name: '중앙 미드필더', positions: ['LCM', 'CM', 'RCM'] },
    'AM': { name: '공격형 미드필더', positions: ['LM', 'LAM', 'CAM', 'RAM', 'RM'] },
    'FW': { name: '공격수', positions: ['LW', 'LF', 'LS', 'CF', 'ST', 'RS', 'RF', 'RW'] },
  };

  const playerNames: PlayerNames = {
    korean: [
      '손흥민', '이강인', '김민재', '황희찬', '황인범', '조규성', '정우영', '백승호',
      '김영권', '김진수', '홍현석', '권창훈', '이재성', '나상호', '황의조', '김승규',
      '조현우', '송범근', '윤종규', '정승현', '이영표', '박주호', '차두리', '기성용'
    ],
    world: [
      'Ronaldo', 'Messi', 'Neymar', 'Mbappe', 'Haaland', 'De Bruyne', 'Salah', 'Kane',
      'Benzema', 'Modric', 'Lewandowski', 'Vinicius', 'Pedri', 'Gavi', 'Bellingham', 'Saka',
      'Foden', 'Grealish', 'Martinez', 'Courtois', 'Alisson', 'Van Dijk', 'Ramos', 'Silva'
    ]
  };

  const getPositionColor = (position: string): string => {
    if (!position) return '#666';
    const pos = position.toUpperCase();
    if (pos === 'GK') return '#FFD700';
    if (pos.includes('B') || pos === 'CB' || pos === 'LB' || pos === 'RB' || pos === 'LCB' || pos === 'RCB' || pos === 'LWB' || pos === 'RWB') return '#3B82F6';
    if (pos.includes('M') || pos.includes('DM') || pos.includes('CM') || pos.includes('AM')) return '#10B981';
    return '#EF4444';
  };

  const showError = (message: string): void => {
    setErrorMessage(message);
    setTimeout(() => setErrorMessage(''), 3000);
  };

  const getDefaultPositionCoordinates = (position: string): Coordinates => {
    const positionMap: { [key: string]: Coordinates } = {
      'GK': { x: 50, y: 91 },
      'LWB': { x: 12, y: 62 },
      'LB': { x: 20, y: 75 },
      'LCB': { x: 37, y: 75 },
      'CB': { x: 50, y: 75 },
      'RCB': { x: 63, y: 75 },
      'RB': { x: 80, y: 75 },
      'RWB': { x: 88, y: 62 },
      'LDM': { x: 35, y: 60 },
      'CDM': { x: 50, y: 60 },
      'RDM': { x: 65, y: 60 },
      'LCM': { x: 35, y: 49 },
      'CM': { x: 50, y: 49 },
      'RCM': { x: 65, y: 49 },
      'LM': { x: 12, y: 45 },
      'LAM': { x: 35, y: 35 },
      'CAM': { x: 50, y: 35 },
      'RAM': { x: 65, y: 35 },
      'RM': { x: 88, y: 45 },
      'LW': { x: 12, y: 20 },
      'LF': { x: 35, y: 22 },
      'LS': { x: 40, y: 15 },
      'CF': { x: 50, y: 20 },
      'ST': { x: 50, y: 15 },
      'RS': { x: 60, y: 15 },
      'RF': { x: 65, y: 22 },
      'RW': { x: 88, y: 20 },
    };
    
    return positionMap[position] || { x: 50, y: 50 };
  };

  const getPositionByLocation = (x: number, y: number): string => {
    if (y < 10) {
      showError('이 구역에는 선수를 배치할 수 없습니다!');
      return draggedPlayer?.position || 'ST';
    }
    
    if (y > 82) {
      const hasGK = players.some(p => p.position === 'GK' && p.id !== draggedPlayer?.id);
      if (hasGK) {
        showError('골키퍼는 한 명만 가능합니다!');
        return draggedPlayer?.position || 'ST';
      }
      return 'GK';
    }
    
    if (y > 69) {
      if (x < 20) return 'LB';
      if (x < 40) return 'LCB';
      if (x < 60) return 'CB';
      if (x < 80) return 'RCB';
      return 'RB';
    }
    
    if (y > 56) {
      if (x < 15) return 'LWB';
      if (x < 40) return 'LDM';
      if (x < 60) return 'CDM';
      if (x < 85) return 'RDM';
      return 'RWB';
    }
    
    if (y > 43) {
      if (x < 18 || x > 82) return x < 50 ? 'LM' : 'RM';
      if (x < 40) return 'LCM';
      if (x < 60) return 'CM';
      return 'RCM';
    }
    
    if (y > 30) {
      if (x < 18 || x > 82) return x < 50 ? 'LM' : 'RM';
      if (x < 40) return 'LAM';
      if (x < 60) return 'CAM';
      return 'RAM';
    }
    
    if (y > 20) {
      if (x < 18 || x > 82) return x < 50 ? 'LW' : 'RW';
      if (x < 40) return 'LF';
      if (x < 60) return 'CF';
      return 'RF';
    }
    
    if (x < 18 || x > 82) return x < 50 ? 'LW' : 'RW';
    if (x < 40) return 'LS';
    if (x < 60) return 'ST';
    return 'RS';
  };

  const getRandomName = (): string => {
    const allNames = [...playerNames.korean, ...playerNames.world];
    const usedNames = players.map(p => p.name);
    const availableNames = allNames.filter(name => !usedNames.includes(name));
    
    if (availableNames.length === 0) {
      return `선수 ${players.length + 1}`;
    }
    
    return availableNames[Math.floor(Math.random() * availableNames.length)];
  };

  const loadFormation = (formationKey: string): void => {
    setFormation(formationKey);
    const template = formations[formationKey];
    const newPlayers: Player[] = template.map((t, i) => ({
      id: Date.now() + i,
      name: getRandomName(),
      position: t.pos,
      x: t.x,
      y: t.y,
    }));
    setPlayers(newPlayers);
  };

  const addPlayer = (): void => {
    const newPlayer: Player = {
      id: Date.now(),
      name: getRandomName(),
      position: 'ST',
      x: 50,
      y: 15,
    };
    setPlayers([...players, newPlayer]);
  };

  const updatePlayer = (id: number, field: keyof Player, value: string | number): void => {
    if (field === 'position' && value === 'GK') {
      const hasGK = players.some(p => p.position === 'GK' && p.id !== id);
      if (hasGK) {
        showError('골키퍼는 한 명만 가능합니다!');
        return;
      }
    }
    
    if (field === 'position' && typeof value === 'string') {
      const coords = getDefaultPositionCoordinates(value);
      setPlayers(players.map(p => p.id === id ? { ...p, position: value, x: coords.x, y: coords.y } : p));
    } else {
      setPlayers(players.map(p => p.id === id ? { ...p, [field]: value } : p));
    }
  };

  const deletePlayer = (id: number): void => {
    setPlayers(players.filter(p => p.id !== id));
  };

  const handleBallMouseDown = (e: React.MouseEvent<HTMLDivElement>, player: Player): void => {
    if (player.position === 'GK') return;
    
    e.preventDefault();
    e.stopPropagation();
    
    const ball = e.currentTarget;
    const rect = ball.getBoundingClientRect();
    
    setDragOffset({
      x: e.clientX - rect.left - rect.width / 2,
      y: e.clientY - rect.top - rect.height / 2
    });
    setDraggedPlayer(player);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>): void => {
    if (!draggedPlayer || !fieldRef.current) return;

    const rect = fieldRef.current.getBoundingClientRect();
    const x = ((e.clientX - dragOffset.x - rect.left) / rect.width) * 100;
    const y = ((e.clientY - dragOffset.y - rect.top) / rect.height) * 100;

    const clampedX = Math.max(5, Math.min(95, x));
    const clampedY = Math.max(5, Math.min(95, y));
    
    const newPosition = getPositionByLocation(clampedX, clampedY);

    setPlayers(prev => prev.map(p => 
      p.id === draggedPlayer.id 
        ? { ...p, x: clampedX, y: clampedY, position: newPosition }
        : p
    ));
  };

  const handleMouseUp = (): void => {
    setDraggedPlayer(null);
  };

  const toggleSection = (category: string): void => {
    setCollapsedSections(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  const groupPlayersByPosition = (): { [key: string]: Player[] } => {
    const grouped: { [key: string]: Player[] } = {};
    Object.keys(positionCategories).forEach(category => {
      grouped[category] = players.filter(p => 
        positionCategories[category].positions.includes(p.position)
      );
    });
    return grouped;
  };

  const groupedPlayers = groupPlayersByPosition();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 p-4"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}>
      {errorMessage && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 animate-bounce">
          <div className="bg-red-600 text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3 border-2 border-red-400">
            <span className="text-2xl">⚠️</span>
            <span className="font-bold text-lg">{errorMessage}</span>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-6 text-center">
          ⚽ FIFA 스쿼드 빌더
        </h1>

        <div className="flex gap-4 mb-6 flex-wrap">
          <button
            onClick={addPlayer}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition"
          >
            <Plus size={20} />
            선수 추가
          </button>
          
          <select
            value={formation}
            onChange={(e) => loadFormation(e.target.value)}
            className="bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700"
          >
            <option value="4-3-3">4-3-3</option>
            <option value="4-4-2">4-4-2</option>
          </select>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div
              ref={fieldRef}
              className="relative bg-green-700 rounded-lg overflow-hidden shadow-2xl"
              style={{
                backgroundImage: 'linear-gradient(0deg, #15803d 0%, #15803d 50%, #166534 50%, #166534 100%)',
                backgroundSize: '100% 20px',
                aspectRatio: '3/4',
              }}
            >
              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: 0.3 }}>
                <rect x="5%" y="2%" width="90%" height="20%" fill="none" stroke="white" strokeWidth="2" />
                <rect x="5%" y="78%" width="90%" height="20%" fill="none" stroke="white" strokeWidth="2" />
                <line x1="5%" y1="50%" x2="95%" y2="50%" stroke="white" strokeWidth="2" />
                <circle cx="50%" cy="50%" r="15%" fill="none" stroke="white" strokeWidth="2" />
              </svg>

              {players.map((player) => (
                <div
                  key={player.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: `${player.x}%`,
                    top: `${player.y}%`,
                    pointerEvents: 'none',
                  }}
                >
                  <div
                    className="w-16 h-16 rounded-full shadow-lg flex items-center justify-center relative"
                    style={{
                      background: `radial-gradient(circle at 30% 30%, ${getPositionColor(player.position)}, ${getPositionColor(player.position)}dd)`,
                      border: '3px solid white',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
                      cursor: player.position === 'GK' ? 'not-allowed' : (draggedPlayer?.id === player.id ? 'grabbing' : 'grab'),
                      opacity: player.position === 'GK' ? 0.8 : 1,
                      pointerEvents: 'auto',
                    }}
                    onMouseDown={(e) => handleBallMouseDown(e, player)}
                  >
                    <div className="absolute inset-0 rounded-full" style={{
                      background: 'radial-gradient(circle at 70% 70%, rgba(0,0,0,0.2) 0%, transparent 50%)',
                    }} />
                    
                    <span className="text-white font-bold text-xs z-10">
                      {player.position}
                    </span>
                  </div>

                  {player.name && (
                    <div className="absolute top-full mt-1 left-1/2 transform -translate-x-1/2 whitespace-nowrap pointer-events-none">
                      <span className="bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs font-semibold">
                        {player.name}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-white mb-4">
              선수 명단 ({players.length}명)
            </h2>
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {Object.keys(positionCategories).map((category) => {
                const categoryPlayers = groupedPlayers[category];
                const isCollapsed = collapsedSections[category];
                
                if (categoryPlayers.length === 0) return null;
                
                return (
                  <div key={category} className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
                    <button
                      onClick={() => toggleSection(category)}
                      className="w-full px-4 py-3 flex items-center justify-between bg-gray-750 hover:bg-gray-700 transition"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-white font-bold">
                          {positionCategories[category].name}
                        </span>
                        <span className="bg-gray-600 text-white text-xs px-2 py-1 rounded-full">
                          {categoryPlayers.length}
                        </span>
                      </div>
                      {isCollapsed ? (
                        <ChevronDown size={20} className="text-gray-400" />
                      ) : (
                        <ChevronUp size={20} className="text-gray-400" />
                      )}
                    </button>
                    
                    {!isCollapsed && (
                      <div className="p-2 space-y-2">
                        {categoryPlayers.map((player) => (
                          <div
                            key={player.id}
                            className="bg-gray-700 rounded-lg p-3 shadow"
                          >
                            <div className="flex items-center gap-3 mb-2">
                              <div
                                className="w-10 h-10 rounded-full flex-shrink-0"
                                style={{
                                  background: `radial-gradient(circle at 30% 30%, ${getPositionColor(player.position)}, ${getPositionColor(player.position)}dd)`,
                                  border: '2px solid white',
                                }}
                              />
                              <input
                                type="text"
                                value={player.name}
                                onChange={(e) => updatePlayer(player.id, 'name', e.target.value)}
                                placeholder="선수 이름"
                                className="flex-1 bg-gray-600 text-white px-3 py-2 rounded border border-gray-500 focus:border-blue-500 focus:outline-none"
                              />
                            </div>

                            <div className="flex gap-2">
                              <select
                                value={player.position}
                                onChange={(e) => updatePlayer(player.id, 'position', e.target.value)}
                                className="flex-1 bg-gray-600 text-white px-3 py-2 rounded border border-gray-500 focus:border-blue-500 focus:outline-none text-sm"
                              >
                                <option value="GK">GK (골키퍼)</option>
                                <optgroup label="수비수">
                                  <option value="LWB">LWB (좌측 윙백)</option>
                                  <option value="LB">LB (좌측 풀백)</option>
                                  <option value="LCB">LCB (좌측 중앙 수비수)</option>
                                  <option value="CB">CB (중앙 수비수)</option>
                                  <option value="RCB">RCB (우측 중앙 수비수)</option>
                                  <option value="RB">RB (우측 풀백)</option>
                                  <option value="RWB">RWB (우측 윙백)</option>
                                </optgroup>
                                <optgroup label="수비형 미드필더">
                                  <option value="LDM">LDM (좌측 수비형 미드필더)</option>
                                  <option value="CDM">CDM (중앙 수비형 미드필더)</option>
                                  <option value="RDM">RDM (우측 수비형 미드필더)</option>
                                </optgroup>
                                <optgroup label="중앙 미드필더">
                                  <option value="LCM">LCM (좌측 중앙 미드필더)</option>
                                  <option value="CM">CM (중앙 미드필더)</option>
                                  <option value="RCM">RCM (우측 중앙 미드필더)</option>
                                </optgroup>
                                <optgroup label="공격형 미드필더">
                                  <option value="LM">LM (좌측 미드필더)</option>
                                  <option value="LAM">LAM (좌측 공격형 미드필더)</option>
                                  <option value="CAM">CAM (중앙 공격형 미드필더)</option>
                                  <option value="RAM">RAM (우측 공격형 미드필더)</option>
                                  <option value="RM">RM (우측 미드필더)</option>
                                </optgroup>
                                <optgroup label="공격수">
                                  <option value="LW">LW (좌측 윙어)</option>
                                  <option value="LF">LF (좌측 포워드)</option>
                                  <option value="LS">LS (좌측 스트라이커)</option>
                                  <option value="CF">CF (중앙 포워드)</option>
                                  <option value="ST">ST (스트라이커)</option>
                                  <option value="RS">RS (우측 스트라이커)</option>
                                  <option value="RF">RF (우측 포워드)</option>
                                  <option value="RW">RW (우측 윙어)</option>
                                </optgroup>
                              </select>
                              <button
                                onClick={() => deletePlayer(player.id)}
                                className="bg-red-600 hover:bg-red-700 text-white p-2 rounded transition"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SquadBuilder;