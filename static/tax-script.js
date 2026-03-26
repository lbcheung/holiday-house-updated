const i18nData = {
    "zh-HK": {
        "title": "大灣區稅務指南",
        "subtitle": "比較香港與深圳的個人所得稅",
        "toggleLang": "🇺🇸 English",
        "hkTitle": "🇭🇰 香港",
        "hkBadge": "薪俸稅",
        "hkIncome": "年收入 (HKD)",
        "hkDeductions": "扣除項目",
        "hkMPF": "強積金供款",
        "hkVHIS": "自願醫保保費",
        "hkQDAP": "延期年金/可扣稅供款",
        "hkHomeLoanRent": "居所貸款利息 / 租金",
        "hkCharity": "認可慈善捐款",
        
        "hkAllowances": "免稅額 (按狀況)",
        "hkAllowMarriedCriteria": "已婚 (配偶無入息或合併評稅)",
        "hkAllowSingleParent": "單親免稅額",
        "hkAllowPersonalDis": "個人傷殘免稅額",
        "hkAllowChildCriteria": "合資格的子女 數目",
        "hkAllowDep60": "父母/祖父母 (≧60歲) 數目",
        "hkAllowDep60Live": "其中「同住」的 數目",
        "hkAllowDep55": "父母/祖父母 (55-59歲) 數目",
        "hkAllowDep55Live": "其中「同住」的 數目",
        "hkAllowSibling": "供養兄弟姊妹 數目",
        "hkAllowDisDep": "傷殘受養人 數目",
        "hkYes": "是 (Yes)",
        "hkReduction": "稅款寬減 (如有)",

        "limitMpf": "(上限 $18,000)",
        "limitVhis": "(上限 $8,000)",
        "limitQdap": "(上限 $60,000)",
        "limitHome": "(上限 $100,000)",
        "limitCharity": "(上限為入息減除其他扣除後的 35%)",

        "szTitle": "🇨🇳 深圳",
        "szBadge": "綜合所得",
        "szIncome": "年收入 (RMB)",
        
        "szSocialBreakdown": "社保及公積金明細 (五险一金)",
        "szSocialBase": "月繳費基數",
        "szSocialBaseNote": "(深圳上限約 ~¥41,190)",
        "szSocialHF": "住房公積金繳存比例",
        "szSocialHFNote": "(通常 5% - 12%)",
        
        "szItemized": "專項附加扣除 (按條件計算)",
        "szChildEduCount": "子女教育/嬰幼兒 數目",
        "limitSzChild": "(¥24,000 /孩/年)",
        
        "szEduType": "本人繼續教育類型",
        "szEduNone": "無 (None)",
        "szEduDegree": "學歷/學位 (¥4,800/年)",
        "szEduCert": "職業資格證書 (¥3,600/年)",
        
        "szHousingTitle": "住房狀況 (互斥選項)",
        "szHouseNone": "無申報 (None)",
        "szHouseRent": "深圳住房租金 (¥18,000/年)",
        "szHouseLoan": "首套住房貸款利息 (¥12,000/年)",
        
        "szElderlyTitle": "贍養老人 (>60歲父母)",
        "szOnlyChild": "我是獨生子女",
        "szElderlyNote": "(獨生子女 ¥36,000/年；非獨生需填寫協議分攤金額上限 ¥18,000)",
        
        "szMedical": "大病醫療支出 (自付額)",
        "szMedicalNote": "(超過¥15k的自付金額可扣除，最高扣除上限 ¥80,000/年)",

        "szGBAToggle": "適用大灣區人才補貼 (稅負上限15%)",

        "resNetChargeable": "應繳稅入息實額",
        "resProgTaxTotal": "累進稅總額",
        "resStdTax": "標準稅率 (15%)",
        "resAppTax": "適用稅款 (兩者取其低)",
        "resLessRed": "扣減：稅款寬減",
        "resHkFinal": "香港最終應繳稅款",
        "resAfterTax": "實際年收入 (除稅後)",
        
        "resSzAnnualTaxable": "全年應納稅所得額",
        "resSzBracket": "適用最高稅率",
        "resSzCalcTax": "累進稅總額",
        "resSzGBA": "大灣區人才補貼",
        "resSzFinal": "深圳最終應繳稅款",
        "resEffectiveRate": "有效稅率",

        "bHkFirst": "首 50,000",
        "bHkNext": "次 50,000",
        "bHkRem": "餘額",
        
        "bSzP1": "首 36,000",
        "bSzP2": "次 108,000",
        "bSzP3": "次 156,000",
        "bSzP4": "次 120,000",
        "bSzP5": "次 240,000",
        "bSzP6": "次 300,000",

        "summaryTitle": "匯率與對比",
        "exchangeRateLabel": "1 RMB = HK$",
        "compHk": "香港",
        "compSz": "深圳",
        "compTaxTitle": "應繳稅款對比",
        "compIncomeTitle": "除稅後收入對比",
        
        "warnExceed": "「{field}」的輸入金額已超過法定上限，計算時已自動限制為 {cap}。",

        "formulaTitle": "稅金計算方式總結 (Methodology)",
        "formulaHk": `<strong>香港薪俸稅計算：</strong>
        <ul>
            <li><strong>應繳稅入息實額</strong> = 總收入 - 法定扣除額 - 您合資格的所有免稅額。</li>
            <li><strong>雙重計算機制：</strong>香港稅務局會自動使用「累進稅率」與不扣除免稅額的「標準稅率(15%)」兩種方法計算，並向您徵收其中較低的那筆稅款。</li>
            <li><strong>免稅額：</strong>非常豐富，涵蓋基本免稅額(13.2萬)、已婚(26.4萬)、單親(13.2萬)、傷殘、每名子女(13萬)、每名≧60歲父母(5萬)+同住附加(5萬)、每名55-59歲父母(2.5萬)+同住附加(2.5萬)、以及供養兄弟姊妹等！</li>
            <li><strong>累進稅率階梯：</strong>首5萬(2%)、次5萬(6%)、次5萬(10%)、次5萬(14%)，任何超過20萬港元的部分均按17%計算。</li>
        </ul>`,
        "formulaSz": `<strong>深圳個人所得稅計算：</strong>
        <ul>
            <li><strong>全年應納稅所得額</strong> = 年收入 - 基本減除費用(年度定額6萬) - 法制五险一金 - 各項專項附加扣除。</li>
            <li><strong>五险一金計算法則：</strong>以申報的「月繳費基數」乘以 12 個月，再乘上保險費率總和。深圳的個人承擔標準通常為：養老保險(8%) + 醫療保險(2%) + 失業保險(約0.3%) + 住房公積金(5%~12%)，合計約介於 15.3% 至 22.3% 之間。基數亦設有每月最高上限(通常為全市社平工資之3倍，約4.1萬)。</li>
            <li><strong>專項附加扣除：</strong>按人生不同階段自動給予免稅額。子女教育(每孩2.4萬/年)、贍養父母(獨生子女3.6萬/年)、住房租金(深圳1.8萬)或房貸(1.2萬)二選一。大病醫療等也有額度限制。</li>
            <li><strong>七級累進、累計預扣法與補貼：</strong>深圳採用「累計預扣法」進行按月預繳，即每月的稅額會受當年累計收入與扣除額影響（隨月份增加稅率可能跳轉）。所得額越高，稅率從 3% 攀升至最高 45%。但符合《大灣區高端人才》資歷認定者，稅負封頂於15%。</li>
        </ul>`,

        "glossaryTitle": "名詞解釋與備註",
        "glossary": {
            hk: [
                { t: "基本免稅額", d: "每名納稅人每年均享有的免稅額 (目前為 132,000 港元)。" },
                { t: "已婚人士免稅額", d: "如配偶無應課稅入息或選擇合併評稅，可享 264,000 港元免稅額。若申領此項，不可同時申索基本免稅額。" },
                { t: "受養父母/祖父母 (55-59或≧60)", d: "為你或配偶的父母，且在該年度年滿該歲數。若滿足全年同住條件，再享100%同等金額的「附加免稅額」。" },
                { t: "認可慈善捐款", d: "扣除額上限為應評稅入息減去其他扣除額餘額的 35%。" },
                { t: "標準稅率 (15%)", d: "不扣除任何「免稅額」，按入息淨額(總收入-扣除項目)直接計算固定的 15%。" }
            ],
            sz: [
                { t: "五险繳費基數", d: "通常按照本人上年度月平均工資作為繳費基數。新員工依首月工資。深圳有基數上限(約 41,190 RMB)和下限保護。" },
                { t: "大病醫療", d: "在醫保目錄範圍內的自付部分，累計超過 15,000 RMB 的部分，可在 80,000 RMB 額度內據實扣除。" },
                { t: "房貸與租金互斥", d: "納稅人及其配偶在主要工作城市沒有自有住房而租房，才能享受租金扣除；房貸扣除僅限首套房貸。" },
                { t: "獨生子女與非獨生子女", d: "贍養年滿60歲以上的父母。獨生子女固定扣 36,000元/年；非獨生子女需與兄弟姐妹簽署協議分攤，且每人分攤額最高不超過 18,000元/年。" },
                { t: "大灣區人才補貼 (申領條件)", d: "需為境外(含港澳台)高端人才，每年在大灣區工作滿90天，持有市府認證名單。符合補貼者獲得超額稅負返還。" },
                { t: "社保及公積金的「回籠」", d: "住房公積金與個人養老金帳戶屬於「個人私有財產」。公積金可用於租房或買房提取；養老金則累積至退休或離開內地時一次性結算抽出。" }
            ]
        },
        "sourcesTitle": "資料來源及稅法參考 (References):",
        "sourceHk": "香港稅務局《PAM61C: 基本免稅額、其他免稅額及扣除》",
        "sourceSz": "個人所得稅計算（深圳）法規參考"
    },
    "en": {
        "title": "GBA Tax Compass",
        "subtitle": "Compare your individual income tax in Hong Kong and Shenzhen",
        "toggleLang": "繁體中文",
        "hkTitle": "🇭🇰 Hong Kong",
        "hkBadge": "Salaries Tax",
        "hkIncome": "Annual Income (HKD)",
        "hkDeductions": "Deductions",
        "hkMPF": "MPF Contribution",
        "hkVHIS": "VHIS Premiums",
        "hkQDAP": "QDAP / TVC",
        "hkHomeLoanRent": "Home / Rent Expenses",
        "hkCharity": "Charitable Donations",
        
        "hkAllowances": "Allowances (Criteria Based)",
        "hkAllowMarriedCriteria": "Married (Spouse un-salaried/Joint Assess)",
        "hkAllowSingleParent": "Single Parent Allowance",
        "hkAllowPersonalDis": "Personal Disability Allowance",
        "hkAllowChildCriteria": "Number of Eligible Children",
        "hkAllowDep60": "Dependent Parents (Age ≧60)",
        "hkAllowDep60Live": "Of which, Residing Together",
        "hkAllowDep55": "Dependent Parents (Age 55-59)",
        "hkAllowDep55Live": "Of which, Residing Together",
        "hkAllowSibling": "Dependent Siblings",
        "hkAllowDisDep": "Disabled Dependents",
        "hkYes": "Yes",
        "hkReduction": "Tax Reduction (if any)",

        "limitMpf": "(Max $18,000)",
        "limitVhis": "(Max $8,000)",
        "limitQdap": "(Max $60,000)",
        "limitHome": "(Max $100,000)",
        "limitCharity": "(Max 35% of income after other deductions)",

        "szTitle": "🇨🇳 Shenzhen",
        "szBadge": "Comprehensive Income",
        "szIncome": "Annual Income (RMB)",
        
        "szSocialBreakdown": "Social Insurances & Housing Fund Breakdown",
        "szSocialBase": "Monthly Base Salary",
        "szSocialBaseNote": "(SZ Cap around ~¥41,190)",
        "szSocialHF": "Housing Fund Ratio",
        "szSocialHFNote": "(Typically 5% - 12%)",
        
        "szItemized": "Itemized Deductions (Criteria Based)",
        "szChildEduCount": "Num of Children / Infants",
        "limitSzChild": "(¥24,000 /child/year)",
        
        "szEduType": "Continuing Education Type",
        "szEduNone": "None",
        "szEduDegree": "Academic Degree (¥4,800/yr)",
        "szEduCert": "Vocational Certs (¥3,600/yr)",
        
        "szHousingTitle": "Housing Status (Mutually Exclusive)",
        "szHouseNone": "None",
        "szHouseRent": "SZ Housing Rent (¥18,000/yr)",
        "szHouseLoan": "First Home Loan Interest (¥12,000/yr)",
        
        "szElderlyTitle": "Support for Elderly (>60 years old)",
        "szOnlyChild": "I am an Only Child",
        "szElderlyNote": "(Only Child gets ¥36k flat; Otherwise must split with max ¥18k share)",
        
        "szMedical": "Serious Illness Out-Of-Pocket Expenses",
        "szMedicalNote": "(Only portion exceeding ¥15k is deductible, capped at ¥80,000/yr)",

        "szGBAToggle": "Apply GBA Talent Subsidy (Caps tax at 15%)",

        "resNetChargeable": "Net Chargeable Income",
        "resProgTaxTotal": "Progressive Tax Total",
        "resStdTax": "Standard Rate Tax (15%)",
        "resAppTax": "Applicable Tax (Lower of above)",
        "resLessRed": "Less: Tax Reduction",
        "resHkFinal": "Final HK Tax Payable",
        "resAfterTax": "Actual Annual Income (After Tax)",
        
        "resSzAnnualTaxable": "Annual Taxable Income",
        "resSzBracket": "Applicable Bracket",
        "resSzCalcTax": "Progressive Tax Total",
        "resSzGBA": "GBA Talent Subsidy",
        "resSzFinal": "Final SZ Tax Payable",
        "resEffectiveRate": "Effective Tax Rate",

        "bHkFirst": "First 50,000",
        "bHkNext": "Next 50,000",
        "bHkRem": "Remainder",
        
        "bSzP1": "First 36,000",
        "bSzP2": "Next 108,000",
        "bSzP3": "Next 156,000",
        "bSzP4": "Next 120,000",
        "bSzP5": "Next 240,000",
        "bSzP6": "Next 300,000",

        "summaryTitle": "Exchange Rate & Comparison",
        "exchangeRateLabel": "1 RMB = HK$",
        "compHk": "Hong Kong",
        "compSz": "Shenzhen",
        "compTaxTitle": "Tax Payable Comparison",
        "compIncomeTitle": "After-Tax Income Comparison",
        
        "warnExceed": "The amount entered for '{field}' exceeds the limit. It has been capped at {cap} for calculation.",

        "formulaTitle": "Calculation Methodology",
        "formulaHk": `<strong>Hong Kong Salaries Tax:</strong>
        <ul>
            <li><strong>Net Chargeable Income</strong> = Total Income - Deductions - Allowances.</li>
            <li><strong>Dual-System Metric:</strong> The IRD calculates your tax via both the Progressive Rate and the Standard Rate (15%), automatically assessing you on the lower outcome.</li>
            <li><strong>Allowances Galore:</strong> Wide coverage including Basic (132k), Married (264k), Single Parent (132k), Children (130k each), Dependent Parents >60 (50k) or 55-59 (25k). An identical overlapping allowance is matched 1-to-1 if the parent physically resides with you continuously!</li>
            <li><strong>Progressive Breakdown:</strong> Sliced into HK$50k bands triggering at 2%, 6%, 10%, 14%, capping at 17% for any remainders above 200k.</li>
        </ul>`,
        "formulaSz": `<strong>Shenzhen Individual Income Tax:</strong>
        <ul>
            <li><strong>Itemized Deduction Events:</strong> Triggers tax breaks via specific life events: Childcare/Education (24k/yr), Elderly Support (up to 36k/yr for single children), and mutually exclusive statuses of either Housing Rent (18k/yr) or Home Loan (12k/yr). Serious medical excesses are additionally deductible up to 80k.</li>
            <li><strong>7-Tier Progression & Cumulative Method:</strong> SZ uses a "Cumulative Withholding Method" (累計預扣法). Each month's tax is calculated based on the cumulative income/deductions since Jan 1st of that year (meaning your tax rate might increase as you cross brackets mid-year). Higher incomes trigger rates up to 45%, but GBA Talents are capped at 15%.</li>
        </ul>`,

        "glossaryTitle": "Glossary & Notes",
        "glossary": {
            hk: [
                { t: "Basic Allowance", d: "Applied to every individual taxpayer automatically (currently HK$ 132,000)." },
                { t: "Married Person's Allowance", d: "Granted if spouse has no income or elects joint assessment (HK$ 264,000 total)." },
                { t: "Dependent Parents (55-59 or >60)", d: "Base amounts are 25k and 50k respectively per parent. If residing continuously with the parent for the whole year, an additional identical amount is granted!" },
                { t: "Charitable Donations", d: "Max deduction cannot exceed 35% of the assessable income minus other deductions." },
                { t: "Standard Rate", d: "Flat 15% rate applied strictly without utilizing ANY Personal Allowances. Often caps high-income earners." }
            ],
            sz: [
                { t: "Social Insurance Base", d: "Capped around 41,190 RMB (3x SZ Avg Wage). It locks the max amount withdrawn for insurances." },
                { t: "Serious Medical Expense", d: "Only out-of-pocket medical bills exceeding 15,000 RMB qualify, with maximum allowed claims peaking at 80,000 RMB/yr." },
                { t: "Housing Mutex Check", d: "A taxpayer cannot claim Rent deductions and Mortgage reductions simultaneously. Rent requires holding no property locally." },
                { t: "Elderly Support Splitting", d: "Supporting >60 aged parents. Single children get exactly 36,000. Non-single children must allocate shares with siblings where no one claims more than 18,000." },
                { t: "GBA Subsidy", d: "Talents working >90 days in SZ carrying explicit High-End status recognitions are fully reimbursed for individual tax liabilities exceeding 15%." },
                { t: "Recoverable Assets (Social/HF)", d: "Housing Fund and Pension contributions reside in your private account. HF can be withdrawn for rent/mortgage, and Pension is settled upon retirement or permanent departure." }
            ]
        },
        "sourcesTitle": "Sources & Legal References:",
        "sourceHk": "Inland Revenue Department《PAM61C: Basic & Other Allowances and Deductions》",
        "sourceSz": "Shenzhen Individual Income Tax Framework Reference"
    }
};

let currentLang = 'zh-HK';
let activeWarnings = [];

document.addEventListener('DOMContentLoaded', () => {
    
    // Auto-fetch FX Rate
    fetch('https://open.er-api.com/v6/latest/CNY')
        .then(res => res.json())
        .then(data => {
            if (data && data.rates && data.rates.HKD) {
                document.getElementById('exchange-rate').value = data.rates.HKD.toFixed(3);
                
                // Format the update date
                let d = new Date(data.time_last_update_utc);
                let dateStr = `${d.getFullYear()}-${(d.getMonth()+1).toString().padStart(2, '0')}-${d.getDate().toString().padStart(2, '0')}`;
                document.getElementById('fx-date').innerHTML = `<span style="opacity:0.6;">As of: ${dateStr}</span>`;
                updateAll(); 
            }
        })
        .catch(err => {
            console.log('FX API Fetch failed:', err);
            document.getElementById('fx-date').innerHTML = "Rate fetch failed.";
        });

    const langBtn = document.getElementById('lang-toggle-btn');
    langBtn.addEventListener('click', () => {
        currentLang = currentLang === 'zh-HK' ? 'en' : 'zh-HK';
        updateLanguage();
        updateAll();
    });

    const hkIncome = document.getElementById('hk-income');
    const hkAllowMarried = document.getElementById('hk-allow-married');
    const hkAllowSingle = document.getElementById('hk-allow-singleparent');
    const hkAllowPersonalDis = document.getElementById('hk-allow-personaldis');
    const hkAllowChild = document.getElementById('hk-allow-child');
    const hkAllowDep60 = document.getElementById('hk-allow-dep60');
    const hkAllowDep60Live = document.getElementById('hk-allow-dep60-live');
    const hkAllowDep55 = document.getElementById('hk-allow-dep55');
    const hkAllowDep55Live = document.getElementById('hk-allow-dep55-live');
    const hkAllowSibling = document.getElementById('hk-allow-sibling');
    const hkAllowDisDep = document.getElementById('hk-allow-dis-dep');
    const hkReduction = document.getElementById('hk-reduction');
    const hkCharity = document.getElementById('hk-charity');
    const hkDeductSub = document.getElementById('hk-deduct-sub');
    const hkAllowSub = document.getElementById('hk-allow-sub');
    const hkResults = document.getElementById('hk-results');
    
    const szIncome = document.getElementById('sz-income');
    const szSocialBase = document.getElementById('sz-social-base');
    const szSocialHF = document.getElementById('sz-social-hf');
    const szSocialSubLabel = document.getElementById('sz-social-sub');
    const szSocialMathBlock = document.getElementById('sz-social-math-note');
    
    const szChildCount = document.getElementById('sz-child-count');
    const szEduType = document.getElementById('sz-edu-type');
    const szHousingStatus = document.getElementById('sz-housing-status');
    const szElderlyOnlyChild = document.getElementById('sz-elderly-onlychild');
    const szElderlySplitWrap = document.getElementById('sz-elderly-split-wrap');
    const szElderlySplit = document.getElementById('sz-elderly-split');
    const szMedical = document.getElementById('sz-medical');
    
    const szItemSub = document.getElementById('sz-item-sub');
    const szGBA = document.getElementById('sz-gba-subsidy');
    const szResults = document.getElementById('sz-results');
    
    const exRate = document.getElementById('exchange-rate');
    const compTax = document.getElementById('comp-tax');
    const compIncome = document.getElementById('comp-income');

    // Make Social Base intelligent
    szIncome.addEventListener('change', () => {
        let inc = parseFloat(szIncome.value) || 0;
        let suggestedBase = Math.min(inc / 12, 41190); 
        szSocialBase.value = suggestedBase.toFixed(0);
        updateAll();
    });

    const formatCurrency = (val) => Math.max(0, val).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
    const t = (key) => i18nData[currentLang][key] || key;

    function updateLanguage() {
        document.documentElement.lang = currentLang;
        langBtn.textContent = i18nData[currentLang].toggleLang;
        
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (i18nData[currentLang][key]) {
                el.innerHTML = i18nData[currentLang][key]; 
            }
        });
        
        document.getElementById('hk-formula-block').innerHTML = i18nData[currentLang].formulaHk;
        document.getElementById('sz-formula-block').innerHTML = i18nData[currentLang].formulaSz;

        const dict = i18nData[currentLang].glossary;
        document.getElementById('glossary-hk').innerHTML = dict.hk.map(item => `
            <div class="glossary-item">
                <h4>${item.t}</h4>
                <p>${item.d}</p>
            </div>
        `).join('');

        document.getElementById('glossary-sz').innerHTML = dict.sz.map(item => `
            <div class="glossary-item">
                <h4>${item.t}</h4>
                <p>${item.d}</p>
            </div>
        `).join('');
    }

    const processInputs = (nodes, currencySymbol) => {
        return Array.from(nodes).reduce((acc, el) => {
            let val = parseFloat(el.value) || 0;
            let capStr = el.getAttribute('data-cap');
            
            if (capStr) {
                let cap = parseFloat(capStr);
                let wrapper = el.closest('.input-wrapper');
                let nameKey = el.getAttribute('data-name-key');
                let fieldName = t(nameKey) || el.id;

                if (val > cap) {
                    val = cap;
                    if(wrapper) wrapper.classList.add('error');
                    
                    let warnMsg = t('warnExceed')
                        .replace('{field}', fieldName)
                        .replace('{cap}', currencySymbol + " " + formatCurrency(cap));
                    activeWarnings.push(warnMsg);
                } else {
                    if(wrapper) wrapper.classList.remove('error');
                }
            }
            return acc + val;
        }, 0);
    };

    function calculateHK() {
        const income = parseFloat(hkIncome.value) || 0;
        
        const hkPreCharityInputs = document.querySelectorAll('.hk-calc-deduct.hk-pre-charity');
        let preCharityDeducts = processInputs(hkPreCharityInputs, 'HK$');

        let charityRaw = parseFloat(hkCharity.value) || 0;
        let assessableBase = Math.max(0, income - preCharityDeducts);
        let charityCap = assessableBase * 0.35;
        let charityFinal = Math.min(charityRaw, charityCap);
        
        let wrapper = hkCharity.closest('.input-wrapper');
        let fieldName = t(hkCharity.getAttribute('data-name-key')) || 'Charitable Donations';
        if (charityRaw > charityCap) {
            if(wrapper) wrapper.classList.add('error');
            let warnMsg = t('warnExceed').replace('{field}', fieldName).replace('{cap}', "HK$ " + formatCurrency(charityCap) + " (35%)");
            activeWarnings.push(warnMsg);
        } else {
            if(wrapper) wrapper.classList.remove('error');
        }

        let totalDeducts = preCharityDeducts + charityFinal;
        
        // Complex Allowances Rule
        let basicAllow = hkAllowMarried.checked ? 0 : 132000;
        let marriedAllow = hkAllowMarried.checked ? 264000 : 0;
        let singleParentAllow = hkAllowSingle.checked ? 132000 : 0;
        let personalDisAllow = hkAllowPersonalDis.checked ? 75000 : 0;

        let allowCounts = [
            Math.max(0, parseInt(hkAllowChild.value) || 0) * 130000,
            Math.max(0, parseInt(hkAllowDep60.value) || 0) * 50000,
            Math.max(0, parseInt(hkAllowDep60Live.value) || 0) * 50000,
            Math.max(0, parseInt(hkAllowDep55.value) || 0) * 25000,
            Math.max(0, parseInt(hkAllowDep55Live.value) || 0) * 25000,
            Math.max(0, parseInt(hkAllowSibling.value) || 0) * 37500,
            Math.max(0, parseInt(hkAllowDisDep.value) || 0) * 75000
        ];
        
        let sumCriteriaAllows = allowCounts.reduce((a, b) => a + b, 0);
        let totalAllows = basicAllow + marriedAllow + singleParentAllow + personalDisAllow + sumCriteriaAllows;
        
        const reduc = parseFloat(hkReduction.value) || 0;
        
        hkDeductSub.textContent = `(Total: HK$ ${formatCurrency(totalDeducts)})`;
        hkAllowSub.textContent = `(Total: HK$ ${formatCurrency(totalAllows)})`;

        const netChargeable = Math.max(0, income - totalDeducts - totalAllows);
        const netIncome = Math.max(0, income - totalDeducts);
        
        let progTax = 0;
        let progBreakdown = [];
        let r1 = Math.min(netChargeable, 50000);
        if (r1 > 0) {
            let taxAmount = r1 * 0.02; progTax += taxAmount;
            progBreakdown.push(`${t("bHkFirst")} @ 2%: HK$ ${formatCurrency(taxAmount)}`);
        }
        let r2 = Math.min(Math.max(netChargeable - 50000, 0), 50000);
        if (r2 > 0) {
            let taxAmount = r2 * 0.06; progTax += taxAmount;
            progBreakdown.push(`${t("bHkNext")} @ 6%: HK$ ${formatCurrency(taxAmount)}`);
        }
        let r3 = Math.min(Math.max(netChargeable - 100000, 0), 50000);
        if (r3 > 0) {
            let taxAmount = r3 * 0.10; progTax += taxAmount;
            progBreakdown.push(`${t("bHkNext")} @ 10%: HK$ ${formatCurrency(taxAmount)}`);
        }
        let r4 = Math.min(Math.max(netChargeable - 150000, 0), 50000);
        if (r4 > 0) {
            let taxAmount = r4 * 0.14; progTax += taxAmount;
            progBreakdown.push(`${t("bHkNext")} @ 14%: HK$ ${formatCurrency(taxAmount)}`);
        }
        let r5 = Math.max(netChargeable - 200000, 0);
        if (r5 > 0) {
            let taxAmount = r5 * 0.17; progTax += taxAmount;
            progBreakdown.push(`${t("bHkRem")} @ 17%: HK$ ${formatCurrency(taxAmount)}`);
        }

        const standardTax = netIncome * 0.15;
        let taxBeforeReduction = Math.min(progTax, standardTax);
        let finalTax = Math.max(0, taxBeforeReduction - reduc);
        
        let afterTaxIncome = Math.max(0, income - finalTax);

        let html = `
            <div class="result-row" style="flex-direction: column;">
                <div style="display:flex; justify-content:space-between;">
                    <span class="result-label">${t("resNetChargeable")}</span>
                    <span class="result-value">HK$ ${formatCurrency(netChargeable)}</span>
                </div>
            </div>
            
            <div class="result-row" style="flex-direction: column;">
                <div style="display:flex; justify-content:space-between;">
                    <span class="result-label">${t("resProgTaxTotal")}</span>
                    <span class="result-value">HK$ ${formatCurrency(progTax)}</span>
                </div>
                ${progBreakdown.length > 0 ? `<div class="bracket-list">
                    ${progBreakdown.map(b => `<div class="bracket-item">${b}</div>`).join('')}
                </div>` : ''}
            </div>
            <div class="result-row">
                <span class="result-label">${t("resStdTax")}</span>
                <span class="result-value">HK$ ${formatCurrency(standardTax)}</span>
            </div>
            <div class="result-row">
                <span class="result-label">${t("resAppTax")}</span>
                <span class="result-value">HK$ ${formatCurrency(taxBeforeReduction)}</span>
            </div>
            <div class="result-row">
                <span class="result-label">${t("resLessRed")}</span>
                <span class="result-value">- HK$ ${formatCurrency(Math.min(taxBeforeReduction, reduc))}</span>
            </div>
            <div class="result-row total-row">
                <span class="result-label">${t("resHkFinal")}</span>
                <span class="result-value highlight">HK$ ${formatCurrency(finalTax)}</span>
            </div>
            <div class="result-row">
                <span class="result-label">${t("resEffectiveRate")}</span>
                <span class="result-value">${income > 0 ? ((finalTax / income) * 100).toFixed(2) : 0}%</span>
            </div>
            <div class="result-row" style="margin-top:0.75rem; border-top: 1px dashed rgba(255, 255, 255, 0.05); padding-top: 0.75rem; border-bottom: none;">
                <span class="result-label" style="font-weight:600; color:var(--text-primary);">${t("resAfterTax")}</span>
                <span class="result-value highlight-green">HK$ ${formatCurrency(afterTaxIncome)}</span>
            </div>
        `;
        hkResults.innerHTML = html;
        return { finalTax, afterTaxIncome };
    }

    function calculateSZ() {
        const income = parseFloat(szIncome.value) || 0;
        
        // 1. Calculate Social Insurances Mathematically
        let base = parseFloat(szSocialBase.value) || 0;
        let hfRatio = parseFloat(szSocialHF.value) || 0; 
        hfRatio = Math.max(0, Math.min(hfRatio, 100)); // clamp %
        
        let ratioTotal = 0.08 + 0.02 + 0.003 + (hfRatio / 100);
        let annualSocial = base * ratioTotal * 12;

        szSocialSubLabel.textContent = `(Total: ¥ ${formatCurrency(annualSocial)})`;
        szSocialMathBlock.innerHTML = `公式: 月基數 ¥${formatCurrency(base)} × 12月 × [養老8% + 醫療2% + 失業0.3% + 公積金${hfRatio}%] = ${formatCurrency(annualSocial)}`;

        // 2. Calculate Itemized Math
        let itemChild = Math.max(0, parseInt(szChildCount.value) || 0) * 24000;
        let itemEdu = parseFloat(szEduType.value) || 0;
        let itemHousing = parseFloat(szHousingStatus.value) || 0;
        
        if(szElderlyOnlyChild.checked) {
            szElderlySplitWrap.style.display = 'none';
            szElderlySplitWrap.parentElement.style.opacity = '0.5';
        } else {
            szElderlySplitWrap.style.display = 'flex';
            szElderlySplitWrap.parentElement.style.opacity = '1';
        }
        
        let itemElderly = szElderlyOnlyChild.checked ? 36000 : Math.min(parseFloat(szElderlySplit.value) || 0, 18000);
        
        let itemMedicalRaw = parseFloat(szMedical.value) || 0;
        let itemMedical = 0;
        if (itemMedicalRaw > 15000) {
             itemMedical = Math.min(itemMedicalRaw - 15000, 80000);
        }

        let totalItems = itemChild + itemEdu + itemHousing + itemElderly + itemMedical;
        szItemSub.textContent = `(Total: ¥ ${formatCurrency(totalItems)})`;

        // 3. Tax Breakdowns
        const standardExempt = 60000;
        let taxable = income - standardExempt - annualSocial - totalItems;
        taxable = Math.max(0, taxable);

        let tr = 0, brDesc = "";
        if (taxable <= 36000) { tr = 0.03; brDesc = "3%"; }
        else if (taxable <= 144000) { tr = 0.10; brDesc = "10%"; }
        else if (taxable <= 300000) { tr = 0.20; brDesc = "20%"; }
        else if (taxable <= 420000) { tr = 0.25; brDesc = "25%"; }
        else if (taxable <= 660000) { tr = 0.30; brDesc = "30%"; }
        else if (taxable <= 960000) { tr = 0.35; brDesc = "35%"; }
        else { tr = 0.45; brDesc = "45%"; }

        let progBreakdown = [];
        let grossTax = 0;
        
        let s1 = Math.min(taxable, 36000);
        if (s1 > 0) { let tierTax = s1 * 0.03; grossTax += tierTax; progBreakdown.push(`${t("bSzP1")} @ 3%: ¥ ${formatCurrency(tierTax)}`); }
        
        let s2 = Math.min(Math.max(taxable - 36000, 0), 108000);
        if (s2 > 0) { let tierTax = s2 * 0.10; grossTax += tierTax; progBreakdown.push(`${t("bSzP2")} @ 10%: ¥ ${formatCurrency(tierTax)}`); }
        
        let s3 = Math.min(Math.max(taxable - 144000, 0), 156000);
        if (s3 > 0) { let tierTax = s3 * 0.20; grossTax += tierTax; progBreakdown.push(`${t("bSzP3")} @ 20%: ¥ ${formatCurrency(tierTax)}`); }
        
        let s4 = Math.min(Math.max(taxable - 300000, 0), 120000);
        if (s4 > 0) { let tierTax = s4 * 0.25; grossTax += tierTax; progBreakdown.push(`${t("bSzP4")} @ 25%: ¥ ${formatCurrency(tierTax)}`); }
        
        let s5 = Math.min(Math.max(taxable - 420000, 0), 240000);
        if (s5 > 0) { let tierTax = s5 * 0.30; grossTax += tierTax; progBreakdown.push(`${t("bSzP5")} @ 30%: ¥ ${formatCurrency(tierTax)}`); }
        
        let s6 = Math.min(Math.max(taxable - 660000, 0), 300000);
        if (s6 > 0) { let tierTax = s6 * 0.35; grossTax += tierTax; progBreakdown.push(`${t("bSzP6")} @ 35%: ¥ ${formatCurrency(tierTax)}`); }
        
        let s7 = Math.max(taxable - 960000, 0);
        if (s7 > 0) { let tierTax = s7 * 0.45; grossTax += tierTax; progBreakdown.push(`${t("bHkRem")} @ 45%: ¥ ${formatCurrency(tierTax)}`); }

        let finalTax = grossTax;
        let subsidyAmount = 0;

        if (szGBA.checked) {
            const cap = taxable * 0.15;
            if (grossTax > cap) {
                subsidyAmount = grossTax - cap;
                finalTax = cap;
            }
        }
        
        let afterTaxIncome = Math.max(0, income - finalTax);

        let html = `
            <div class="result-row" style="flex-direction: column;">
                <div style="display:flex; justify-content:space-between;">
                    <span class="result-label">${t("resSzAnnualTaxable")}</span>
                    <span class="result-value">¥ ${formatCurrency(taxable)}</span>
                </div>
            </div>

            <div class="result-row">
                <span class="result-label">${t("resSzBracket")}</span>
                <span class="result-value">${taxable > 0 ? brDesc : "0%"}</span>
            </div>

            <div class="result-row" style="flex-direction: column;">
                <div style="display:flex; justify-content:space-between;">
                    <span class="result-label">${t("resSzCalcTax")}</span>
                    <span class="result-value">¥ ${formatCurrency(grossTax)}</span>
                </div>
                ${progBreakdown.length > 0 ? `<div class="bracket-list">
                    ${progBreakdown.map(b => `<div class="bracket-item">${b}</div>`).join('')}
                </div>` : ''}
            </div>
        `;

        if (szGBA.checked && subsidyAmount > 0) {
            html += `
                <div class="result-row">
                    <span class="result-label" style="color:var(--accent-blue)">${t("resSzGBA")}</span>
                    <span class="result-value" style="color:var(--accent-blue)">- ¥ ${formatCurrency(subsidyAmount)}</span>
                </div>
            `;
        }

        html += `
            <div class="result-row total-row">
                <span class="result-label">${t("resSzFinal")}</span>
                <span class="result-value highlight">¥ ${formatCurrency(finalTax)}</span>
            </div>
            <div class="result-row">
                <span class="result-label">${t("resEffectiveRate")}</span>
                <span class="result-value">${income > 0 ? ((finalTax / income) * 100).toFixed(2) : 0}%</span>
            </div>
            <div class="result-row" style="margin-top:0.75rem; border-top: 1px dashed rgba(255, 255, 255, 0.05); padding-top: 0.75rem; border-bottom: none;">
                <span class="result-label" style="font-weight:600; color:var(--text-primary);">${t("resAfterTax")}</span>
                <span class="result-value highlight-green">¥ ${formatCurrency(afterTaxIncome)}</span>
            </div>
        `;
        szResults.innerHTML = html;
        return { finalTax, afterTaxIncome };
    }

    function updateVisuals(hkData, szData) {
        const rate = parseFloat(exRate.value) || 1.1;
        
        let hkTax = hkData.finalTax;
        let szTaxInHKD = szData.finalTax * rate;
        let hkInc = hkData.afterTaxIncome;
        let szIncInHKD = szData.afterTaxIncome * rate;

        let maxTax = Math.max(hkTax, szTaxInHKD, 1);
        let maxInc = Math.max(hkInc, szIncInHKD, 1);
        
        let hkH_Tax = Math.max((hkTax / maxTax) * 100, 1);
        let szH_Tax = Math.max((szTaxInHKD / maxTax) * 100, 1);
        if(hkTax === 0) hkH_Tax = 0; if(szTaxInHKD === 0) szH_Tax = 0;

        let hkH_Inc = Math.max((hkInc / maxInc) * 100, 1);
        let szH_Inc = Math.max((szIncInHKD / maxInc) * 100, 1);
        if(hkInc === 0) hkH_Inc = 0; if(szIncInHKD === 0) szH_Inc = 0;

        const isMobile = window.innerWidth <= 768;

        compTax.innerHTML = `
            <div class="bar-container">
                <div class="bar-label">${t("compHk")}</div>
                <div class="bar bar-hk" style="${isMobile ? `width: ${hkH_Tax}%` : `height: ${hkH_Tax}%`}">
                    <div class="bar-value">HK$ ${formatCurrency(hkTax)}</div>
                </div>
            </div>
            <div class="bar-container">
                <div class="bar-label">${t("compSz")}</div>
                <div class="bar bar-sz" style="${isMobile ? `width: ${szH_Tax}%` : `height: ${szH_Tax}%`}">
                    <div class="bar-value" style="font-size: 0.8125rem;">¥ ${formatCurrency(szData.finalTax)}<br><span style="font-size:0.75em;opacity:0.9; font-weight: 500;">(HK$ ${formatCurrency(szTaxInHKD)})</span></div>
                </div>
            </div>
        `;

        compIncome.innerHTML = `
            <div class="bar-container">
                <div class="bar-label">${t("compHk")}</div>
                <div class="bar bar-hk-income" style="${isMobile ? `width: ${hkH_Inc}%` : `height: ${hkH_Inc}%`}">
                    <div class="bar-value">HK$ ${formatCurrency(hkInc)}</div>
                </div>
            </div>
            <div class="bar-container">
                <div class="bar-label">${t("compSz")}</div>
                <div class="bar bar-sz-income" style="${isMobile ? `width: ${szH_Inc}%` : `height: ${szH_Inc}%`}">
                    <div class="bar-value" style="font-size: 0.8125rem;">¥ ${formatCurrency(szData.afterTaxIncome)}<br><span style="font-size:0.75em;opacity:0.9; font-weight: 500;">(HK$ ${formatCurrency(szIncInHKD)})</span></div>
                </div>
            </div>
        `;
    }

    function renderWarnings() {
        const warnBox = document.getElementById('warning-box');
        const warnText = document.getElementById('warning-text');
        const uniqueWarnings = [...new Set(activeWarnings)];
        
        if (uniqueWarnings.length > 0) {
            warnBox.style.display = 'flex';
            warnText.innerHTML = uniqueWarnings.join('<br><br>');
        } else {
            warnBox.style.display = 'none';
            warnText.innerHTML = '';
        }
    }

    function updateAll() {
        activeWarnings = [];
        const hkData = calculateHK();
        const szData = calculateSZ();
        updateVisuals(hkData, szData);
        renderWarnings();
    }

    // Bind events
    const allInputs = document.querySelectorAll('input, select');
    allInputs.forEach(el => {
        if(el.id !== 'exchange-rate') {
            el.addEventListener('input', updateAll);
            if(el.type === 'checkbox') el.addEventListener('change', updateAll);
        }
    });
    
    window.addEventListener('resize', updateAll);

    // Init
    updateLanguage();
    updateAll();
});
