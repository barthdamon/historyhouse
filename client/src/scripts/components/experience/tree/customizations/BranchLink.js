// import React, { Component } from 'react';
// import * as SRD from "storm-react-diagrams";


// export class AdvancedLinkModel extends DefaultLinkModel {
// 	constructor() {
// 		super("advanced");
// 		this.width = 10;
// 	}
// }

// export class AdvancedPortModel extends DefaultPortModel {
// 	createLinkModel(): AdvancedLinkModel | null {
// 		return new AdvancedLinkModel();
// 	}
// }

// export class AdvancedLinkSegment extends React.Component<{ model: AdvancedLinkModel; path: string }> {
// 	path: SVGPathElement;
// 	circle: SVGCircleElement;
// 	callback: () => any;
// 	percent: number;
// 	handle: any;
// 	mounted: boolean;

// 	constructor(props) {
// 		super(props);
// 		this.percent = 0;
// 	}

// 	componentDidMount() {
// 		this.mounted = true;
// 		this.callback = () => {
// 			if (!this.circle || !this.path) {
// 				return;
// 			}

// 			this.percent += 2;
// 			if (this.percent > 100) {
// 				this.percent = 0;
// 			}

// 			let point = this.path.getPointAtLength(this.path.getTotalLength() * (this.percent / 100.0));

// 			this.circle.setAttribute("cx", "" + point.x);
// 			this.circle.setAttribute("cy", "" + point.y);

// 			if (this.mounted) {
// 				requestAnimationFrame(this.callback);
// 			}
// 		};
// 		requestAnimationFrame(this.callback);
// 	}

// 	componentWillUnmount() {
// 		this.mounted = false;
// 	}

// 	render() {
// 		return (
// 			<>
// 				<path
// 					ref={ref => {
// 						this.path = ref;
// 					}}
// 					strokeWidth={this.props.model.width}
// 					stroke="rgba(255,0,0,0.5)"
// 					d={this.props.path}
// 				/>
// 				<circle
// 					ref={ref => {
// 						this.circle = ref;
// 					}}
// 					r={10}
// 					fill="orange"
// 				/>
// 			</>
// 		);
// 	}
// }

// export class AdvancedLinkFactory extends DefaultLinkFactory {
// 	constructor() {
// 		super();
// 		this.type = "advanced";
// 	}

// 	getNewInstance(initialConfig?: any): AdvancedLinkModel {
// 		return new AdvancedLinkModel();
// 	}

// 	generateLinkSegment(model: AdvancedLinkModel, widget: DefaultLinkWidget, selected: boolean, path: string) {
// 		return (
// 			<g>
// 				<AdvancedLinkSegment model={model} path={path} />
// 			</g>
// 		);
// 	}
// }