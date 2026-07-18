
/* IMPORT */

import * as vscode from 'vscode';
import {getAsciiTreeIndent, getFoldingRangesBy} from './utils';

/* MAIN */

class AsciiTreeFoldingRangeProvider implements vscode.FoldingRangeProvider {

  provideFoldingRanges ( document: vscode.TextDocument ): vscode.FoldingRange[] {

    return getFoldingRangesBy ( document.getText (), getAsciiTreeIndent );

  }

}

/* EXPORT */

export default AsciiTreeFoldingRangeProvider;
