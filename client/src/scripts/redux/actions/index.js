let actions = {
	experienceSelected: (id, description, url) => {
		return {
			type: 'EXPERIENCE_SELECTED',
			id: id,
			description: description,
			url: url
		};
	}
};

export default actions;
