class weatherModel {
    constructor(city, country, temp, conditionText, icon){
        this.city = city;
        this.country = country;
        this.temp = temp;
        this.conditionText = conditionText;
        this.icon = icon;
    }
}

export default weatherModel;