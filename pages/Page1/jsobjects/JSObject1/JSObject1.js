export default {
	index: 0,
	next: () => {
		if(this.index < MovieAPI.data.length - 1) {
			this.index = this.index + 1;
		} else {
			this.index = 0;
		}
	},
	prev: () => {
		if(this.index > 0) {
			this.index = this.index - 1;
		} else {
			this.index = MovieAPI.data.length - 1;
		}
	}
}