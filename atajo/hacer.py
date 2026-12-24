# Genera el atajo «Apuntar pago» sin firmar. No lleva ninguna clave: cada persona pega la suya al instalarlo.
import plistlib, sys, uuid
URL = 'https://nogbwbhbwqjhsuymscwg.supabase.co/rest/v1/rpc/registrar_pago'
PUBLICA = 'sb_publishable_huJMBkcTIf7OBwco99YXAA_c1-ErFlI'  # clave publica de la web, no es secreta
nuevo = lambda: str(uuid.uuid4()).upper()

def texto(v):
    if isinstance(v, str):
        valor = {'string': v, 'attachmentsByRange': {}}
    else:
        valor = {'string': '\ufffc', 'attachmentsByRange': {'{0, 1}': v}}
    return {'Value': valor, 'WFSerializationType': 'WFTextTokenString'}

def campos(d):
    lista = [{'WFItemType': 0, 'WFKey': texto(k), 'WFValue': texto(v)} for k, v in d.items()]
    return {'Value': {'WFDictionaryFieldValueItems': lista}, 'WFSerializationType': 'WFDictionaryFieldValue'}

def sale(u, n): return {'Type': 'ActionOutput', 'OutputUUID': u, 'OutputName': n}
def compra(p): return {'Type': 'ExtensionInput', 'Aggrandizements': [{'Type': 'WFPropertyVariableAggrandizement', 'PropertyName': p}]}
def accion(i, **p): return {'WFWorkflowActionIdentifier': 'is.workflow.actions.' + i, 'WFWorkflowActionParameters': p}

clave, resp, msg = nuevo(), nuevo(), nuevo()
atajo = {
    'WFWorkflowClientVersion': '2607.0.2',
    'WFWorkflowMinimumClientVersion': 900,
    'WFWorkflowMinimumClientVersionString': '900',
    'WFWorkflowIcon': {'WFWorkflowIconStartColor': 463140863, 'WFWorkflowIconGlyphNumber': 59511},
    'WFWorkflowTypes': [],
    'WFWorkflowHasShortcutInputVariables': True,
    'WFWorkflowInputContentItemClasses': ['WFStringContentItem', 'WFRichTextContentItem', 'WFGenericFileContentItem', 'WFWalletTransactionContentItem'],
    'WFWorkflowOutputContentItemClasses': [],
    'WFWorkflowImportQuestions': [{'ActionIndex': 0, 'Category': 'Parameter', 'ParameterKey': 'WFTextActionText', 'DefaultValue': '', 'Text': 'Pega aquí tu clave (la app ya la ha copiado)'}],
    'WFWorkflowActions': [
        accion('gettext', UUID=clave, WFTextActionText=''),
        accion('downloadurl', UUID=resp, WFURL=URL, WFHTTPMethod='POST', ShowHeaders=True,
               WFHTTPHeaders=campos({'apikey': PUBLICA}), WFHTTPBodyType='JSON',
               WFJSONValues=campos({'token': sale(clave, 'Texto'), 'importe': compra('Amount'), 'comercio': compra('Merchant'),
                                    'tarjeta': compra('Card or Pass'), 'raw': {'Type': 'ExtensionInput'}})),
        accion('getvalueforkey', UUID=msg, WFGetDictionaryValueType='Value', WFDictionaryKey='mensaje',
               WFInput={'Value': sale(resp, 'Contenido de URL'), 'WFSerializationType': 'WFTextTokenAttachment'}),
        accion('notification', WFNotificationActionTitle='Mis apps', WFNotificationActionBody=texto(sale(msg, 'Valor del diccionario'))),
    ],
}
open(sys.argv[1], 'wb').write(plistlib.dumps(atajo, fmt=plistlib.FMT_BINARY))
