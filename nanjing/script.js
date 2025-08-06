// 在页面加载完成后执行
window.onload = function() {
    // 创建地图实例
    var map = new AMap.Map('map-container', {
        zoom: 12, // 初始缩放级别
        center: [118.78, 32.04] // 地图中心点（南京的经纬度）
    });

    // 定义景点数据（经纬度和名称）
    var spots = [
        { name: '雨花台烈士陵园', position: [118.780177,31.998425] },
        { name: '梅园新村纪念馆', position: [118.801602,32.042379] },
        { name: '侵华日军南京大屠杀遇难同胞纪念馆', position: [118.742372,32.035217] },
        { name: '渡江胜利纪念馆', position: [118.73173,32.073563] },
        { name: '南京工运纪念馆', position: [118.6932,32.124637] },
        // 更多景点
    ];

    // 遍历景点数组，为每个景点创建标记
    spots.forEach(function(spot) {
        var marker = new AMap.Marker({
            position: spot.position,
            title: spot.name
        });
        map.add(marker);
    });
};

/*轮播切换*/
document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const nextButton = document.querySelector('.next-button');
    const prevButton = document.querySelector('.prev-button');
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        slides[index].classList.add('active');
    }

    nextButton.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    });

    prevButton.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    });

    // 可选：实现自动轮播
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 5000); // 每5秒切换一次
});