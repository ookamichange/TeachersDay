const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// 静态文件服务
app.use(express.static(__dirname));

// 支持视频和图片的素材数据API
app.get('/api/photos', (req, res) => {
    const media = [
        {
            src: '/img_src/li_hqs1.jpg',
            desc: '李老师和韩清枢小朋友',
            type: 'image'
        },
        {
            src: '/img_src/yuan2.mp4',
            desc: '袁袁老师给小朋友上课',
            type: 'video'
        },
        {
            src: '/img_src/zhong.mp4',
            desc: '钟钟老师陪小朋友午睡',
            type: 'video'
        },
        {
            src: '/img_src/yuan_hqs2.jpg',
            desc: '袁袁老师演练接放学',
            type: 'image'
        },
        {
            src: '/img_src/li2.mp4',
            desc: '李老师带小朋友玩游戏',
            type: 'video'
        },
        {
            src: '/img_src/yuan_xie.mp4',
            desc: '小谢老师带小朋友玩游戏',
            type: 'video'
        },
        {
            src: '/img_src/all.png',
            desc: '全家福',
            type: 'image'
        }
    ];
    
    res.json(media);
});

app.listen(PORT, () => {
    console.log(`🎉 服务器启动成功！`);
    console.log(`📍 访问地址: http://localhost:${PORT}`);
    console.log(`👩‍🏫 教师节快乐！感谢老师们的辛勤付出！`);
});