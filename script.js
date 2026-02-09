/**
 * 環境監測顯示 - JavaScript
 * 
 * 此檔案可用於動態更新監測數據
 * 目前為靜態顯示，可根據需求擴展功能
 */

// 監測數據物件
const monitoringData = {
    temperature: 27.2,      // 溫度 (°C)
    humidity: 51.6,         // 濕度 (%)
    pm25: {
        value: null,        // PM2.5 數值
        status: '優',       // 狀態 (優/良/普通/不良/危害)
        statusEn: 'Good'    // 英文狀態
    },
    pm10: {
        value: null,        // PM10 數值
        status: '優',       // 狀態
        statusEn: 'Good'    // 英文狀態
    }
};

/**
 * 更新顯示數據
 * @param {Object} data - 新的監測數據
 */
function updateDisplay(data) {
    // 更新溫度
    if (data.temperature !== undefined) {
        const tempElement = document.querySelector('.temperature .number');
        if (tempElement) {
            tempElement.textContent = data.temperature.toFixed(1);
        }
    }

    // 更新濕度
    if (data.humidity !== undefined) {
        const humidityElement = document.querySelector('.humidity .number');
        if (humidityElement) {
            humidityElement.textContent = data.humidity.toFixed(1);
        }
    }

    // 更新 PM2.5 狀態
    if (data.pm25) {
        const pm25Blocks = document.querySelectorAll('.pm-block');
        if (pm25Blocks[0]) {
            const chineseStatus = pm25Blocks[0].querySelector('.chinese');
            const englishStatus = pm25Blocks[0].querySelector('.english');
            if (chineseStatus) chineseStatus.textContent = data.pm25.status;
            if (englishStatus) englishStatus.textContent = data.pm25.statusEn;
        }
    }

    // 更新 PM10 狀態
    if (data.pm10) {
        const pm10Blocks = document.querySelectorAll('.pm-block');
        if (pm10Blocks[1]) {
            const chineseStatus = pm10Blocks[1].querySelector('.chinese');
            const englishStatus = pm10Blocks[1].querySelector('.english');
            if (chineseStatus) chineseStatus.textContent = data.pm10.status;
            if (englishStatus) englishStatus.textContent = data.pm10.statusEn;
        }
    }
}

/**
 * 取得空氣品質狀態的顏色
 * @param {string} status - 狀態文字
 * @returns {string} - 對應的顏色代碼
 */
function getStatusColor(status) {
    const colorMap = {
        '優': '#4ade80',     // 綠色
        '良': '#84cc16',     // 黃綠色
        '普通': '#facc15',   // 黃色
        '不良': '#fb923c',   // 橘色
        '危害': '#ef4444'    // 紅色
    };
    return colorMap[status] || '#4ade80';
}

// 頁面載入完成後初始化
document.addEventListener('DOMContentLoaded', function() {
    console.log('環境監測顯示已載入');
    
    // 可在此處添加初始化邏輯
    // 例如：從 API 獲取實時數據
});
