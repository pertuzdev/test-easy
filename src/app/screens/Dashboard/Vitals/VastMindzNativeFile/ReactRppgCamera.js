import React from 'react';
import { requireNativeComponent } from 'react-native';

const RCTCameraView = requireNativeComponent('RppgCamera');

class ReactRppgCamera extends React.PureComponent {
    _onClick = (event) => {
        if (!this.props.onClick) {
            return;
        }

        this.props.onClick(event.nativeEvent);
    };

    render() {
        return <RCTCameraView {...this.props} onClick={this._onClick}/>;
    }
}
export default ReactRppgCamera;
