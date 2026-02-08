import { Card, Statistic, Slider, Space, Button } from 'tdesign-react';
import { SoundIcon, SoundOffIcon, RefreshIcon } from 'tdesign-icons-react';
import './WoodenFish.css';

function WoodenFish({ 
  count = 0,
  onClick,
  onReset,
  volume = 0.5,
  onVolumeChange,
  soundEnabled = true,
  onSoundToggle 
}) {
  return (
    <div className="wooden-fish-container">
      <Card className="wooden-fish-card" shadow shadowProps={{ elevation: 10 }}>
        <Space direction="vertical" size="large" align="center">
          <div 
            className={`fish-body ${count > 0 ? 'fish-active' : ''}`}
            onClick={onClick}
          >
            <div className="fish-pattern">
              <div className="fish-eye fish-eye-left"></div>
              <div className="fish-eye fish-eye-right"></div>
              <div className="fish-mouth"></div>
            </div>
            <div className="fish-shadow"></div>
          </div>
          
          <Statistic
            title="功德"
            value={count}
            theme="primary"
            className="gongde-counter"
          />
          
          <Space direction="vertical" size="small" align="center">
            <Space align="center">
              <Button
                variant="text"
                icon={soundEnabled ? <SoundIcon /> : <SoundOffIcon />}
                onClick={onSoundToggle}
              />
              <Slider
                value={volume * 100}
                onChange={(value) => onVolumeChange(value / 100)}
                className="volume-slider"
                min={0}
                max={100}
                style={{ width: '150px' }}
              />
            </Space>
            
            <Button
              variant="outline"
              icon={<RefreshIcon />}
              onClick={onReset}
            >
              重置功德
            </Button>
          </Space>
        </Space>
      </Card>
    </div>
  );
}

export default WoodenFish;
