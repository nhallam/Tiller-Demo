(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/polyfills/find.js
  var require_find = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/polyfills/find.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = void 0;
      var find = Array.prototype.find ? function(list, predicate) {
        return Array.prototype.find.call(list, predicate);
      } : function(list, predicate) {
        for (var i = 0; i < list.length; i++) {
          var value = list[i];
          if (predicate(value)) {
            return value;
          }
        }
      };
      var _default = find;
      exports.default = _default;
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/polyfills/objectValues.js
  var require_objectValues = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/polyfills/objectValues.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = void 0;
      var objectValues = Object.values || function(obj) {
        return Object.keys(obj).map(function(key) {
          return obj[key];
        });
      };
      var _default = objectValues;
      exports.default = _default;
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/polyfills/objectEntries.js
  var require_objectEntries = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/polyfills/objectEntries.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = void 0;
      var objectEntries = Object.entries || function(obj) {
        return Object.keys(obj).map(function(key) {
          return [key, obj[key]];
        });
      };
      var _default = objectEntries;
      exports.default = _default;
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/nodejsCustomInspectSymbol.js
  var require_nodejsCustomInspectSymbol = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/nodejsCustomInspectSymbol.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = void 0;
      var nodejsCustomInspectSymbol = typeof Symbol === "function" ? Symbol.for("nodejs.util.inspect.custom") : void 0;
      var _default = nodejsCustomInspectSymbol;
      exports.default = _default;
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/defineToJSON.js
  var require_defineToJSON = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/defineToJSON.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = defineToJSON;
      var _nodejsCustomInspectSymbol = _interopRequireDefault(require_nodejsCustomInspectSymbol());
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function defineToJSON(classObject) {
        var fn = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : classObject.prototype.toString;
        classObject.prototype.toJSON = fn;
        classObject.prototype.inspect = fn;
        if (_nodejsCustomInspectSymbol.default) {
          classObject.prototype[_nodejsCustomInspectSymbol.default] = fn;
        }
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/defineToStringTag.js
  var require_defineToStringTag = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/defineToStringTag.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = defineToStringTag;
      function defineToStringTag(classObject) {
        if (typeof Symbol === "function" && Symbol.toStringTag) {
          Object.defineProperty(classObject.prototype, Symbol.toStringTag, {
            get: function get() {
              return this.constructor.name;
            }
          });
        }
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/instanceOf.js
  var require_instanceOf = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/instanceOf.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = void 0;
      var _default = true ? (
        // eslint-disable-next-line no-shadow
        function instanceOf(value, constructor) {
          return value instanceof constructor;
        }
      ) : (
        // eslint-disable-next-line no-shadow
        function instanceOf(value, constructor) {
          if (value instanceof constructor) {
            return true;
          }
          if (value) {
            var valueClass = value.constructor;
            var className = constructor.name;
            if (className && valueClass && valueClass.name === className) {
              throw new Error("Cannot use ".concat(className, ' "').concat(value, '" from another module or realm.\n\nEnsure that there is only one instance of "graphql" in the node_modules\ndirectory. If different versions of "graphql" are the dependencies of other\nrelied on modules, use "resolutions" to ensure only one version is installed.\n\nhttps://yarnpkg.com/en/docs/selective-version-resolutions\n\nDuplicate "graphql" modules cannot be used at the same time since different\nversions may have different capabilities and behavior. The data from one\nversion used in the function from another could produce confusing and\nspurious results.'));
            }
          }
          return false;
        }
      );
      exports.default = _default;
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/inspect.js
  var require_inspect = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/inspect.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = inspect;
      var _nodejsCustomInspectSymbol = _interopRequireDefault(require_nodejsCustomInspectSymbol());
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function _typeof(obj) {
        if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
          _typeof = function _typeof2(obj2) {
            return typeof obj2;
          };
        } else {
          _typeof = function _typeof2(obj2) {
            return obj2 && typeof Symbol === "function" && obj2.constructor === Symbol && obj2 !== Symbol.prototype ? "symbol" : typeof obj2;
          };
        }
        return _typeof(obj);
      }
      function inspect(value) {
        switch (_typeof(value)) {
          case "string":
            return JSON.stringify(value);
          case "function":
            return value.name ? "[function ".concat(value.name, "]") : "[function]";
          case "object":
            if (value) {
              var customInspectFn = getCustomFn(value);
              if (customInspectFn) {
                var customValue = customInspectFn.call(value);
                return typeof customValue === "string" ? customValue : inspect(customValue);
              } else if (Array.isArray(value)) {
                return "[" + value.map(inspect).join(", ") + "]";
              }
              var properties = Object.keys(value).map(function(k) {
                return "".concat(k, ": ").concat(inspect(value[k]));
              }).join(", ");
              return properties ? "{ " + properties + " }" : "{}";
            }
            return String(value);
          default:
            return String(value);
        }
      }
      function getCustomFn(object) {
        var customInspectFn = object[String(_nodejsCustomInspectSymbol.default)];
        if (typeof customInspectFn === "function") {
          return customInspectFn;
        }
        if (typeof object.inspect === "function") {
          return object.inspect;
        }
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/invariant.js
  var require_invariant = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/invariant.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = invariant;
      function invariant(condition, message) {
        if (!condition) {
          throw new Error(message);
        }
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/keyMap.js
  var require_keyMap = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/keyMap.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = keyMap;
      function keyMap(list, keyFn) {
        return list.reduce(function(map, item) {
          return map[keyFn(item)] = item, map;
        }, /* @__PURE__ */ Object.create(null));
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/mapValue.js
  var require_mapValue = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/mapValue.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = mapValue;
      var _objectEntries = _interopRequireDefault(require_objectEntries());
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function mapValue(map, fn) {
        var result = /* @__PURE__ */ Object.create(null);
        var _iteratorNormalCompletion = true;
        var _didIteratorError = false;
        var _iteratorError = void 0;
        try {
          for (var _iterator = (0, _objectEntries.default)(map)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
            var _ref2 = _step.value;
            var _key = _ref2[0];
            var _value = _ref2[1];
            result[_key] = fn(_value, _key);
          }
        } catch (err) {
          _didIteratorError = true;
          _iteratorError = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
              _iterator.return();
            }
          } finally {
            if (_didIteratorError) {
              throw _iteratorError;
            }
          }
        }
        return result;
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/language/kinds.js
  var require_kinds = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/language/kinds.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.Kind = void 0;
      var Kind = Object.freeze({
        // Name
        NAME: "Name",
        // Document
        DOCUMENT: "Document",
        OPERATION_DEFINITION: "OperationDefinition",
        VARIABLE_DEFINITION: "VariableDefinition",
        SELECTION_SET: "SelectionSet",
        FIELD: "Field",
        ARGUMENT: "Argument",
        // Fragments
        FRAGMENT_SPREAD: "FragmentSpread",
        INLINE_FRAGMENT: "InlineFragment",
        FRAGMENT_DEFINITION: "FragmentDefinition",
        // Values
        VARIABLE: "Variable",
        INT: "IntValue",
        FLOAT: "FloatValue",
        STRING: "StringValue",
        BOOLEAN: "BooleanValue",
        NULL: "NullValue",
        ENUM: "EnumValue",
        LIST: "ListValue",
        OBJECT: "ObjectValue",
        OBJECT_FIELD: "ObjectField",
        // Directives
        DIRECTIVE: "Directive",
        // Types
        NAMED_TYPE: "NamedType",
        LIST_TYPE: "ListType",
        NON_NULL_TYPE: "NonNullType",
        // Type System Definitions
        SCHEMA_DEFINITION: "SchemaDefinition",
        OPERATION_TYPE_DEFINITION: "OperationTypeDefinition",
        // Type Definitions
        SCALAR_TYPE_DEFINITION: "ScalarTypeDefinition",
        OBJECT_TYPE_DEFINITION: "ObjectTypeDefinition",
        FIELD_DEFINITION: "FieldDefinition",
        INPUT_VALUE_DEFINITION: "InputValueDefinition",
        INTERFACE_TYPE_DEFINITION: "InterfaceTypeDefinition",
        UNION_TYPE_DEFINITION: "UnionTypeDefinition",
        ENUM_TYPE_DEFINITION: "EnumTypeDefinition",
        ENUM_VALUE_DEFINITION: "EnumValueDefinition",
        INPUT_OBJECT_TYPE_DEFINITION: "InputObjectTypeDefinition",
        // Directive Definitions
        DIRECTIVE_DEFINITION: "DirectiveDefinition",
        // Type System Extensions
        SCHEMA_EXTENSION: "SchemaExtension",
        // Type Extensions
        SCALAR_TYPE_EXTENSION: "ScalarTypeExtension",
        OBJECT_TYPE_EXTENSION: "ObjectTypeExtension",
        INTERFACE_TYPE_EXTENSION: "InterfaceTypeExtension",
        UNION_TYPE_EXTENSION: "UnionTypeExtension",
        ENUM_TYPE_EXTENSION: "EnumTypeExtension",
        INPUT_OBJECT_TYPE_EXTENSION: "InputObjectTypeExtension"
      });
      exports.Kind = Kind;
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/keyValMap.js
  var require_keyValMap = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/keyValMap.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = keyValMap;
      function keyValMap(list, keyFn, valFn) {
        return list.reduce(function(map, item) {
          return map[keyFn(item)] = valFn(item), map;
        }, /* @__PURE__ */ Object.create(null));
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/isInvalid.js
  var require_isInvalid = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/isInvalid.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = isInvalid;
      function isInvalid(value) {
        return value === void 0 || value !== value;
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/valueFromASTUntyped.js
  var require_valueFromASTUntyped = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/valueFromASTUntyped.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.valueFromASTUntyped = valueFromASTUntyped;
      var _keyValMap = _interopRequireDefault(require_keyValMap());
      var _isInvalid = _interopRequireDefault(require_isInvalid());
      var _kinds = require_kinds();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function valueFromASTUntyped(valueNode, variables) {
        switch (valueNode.kind) {
          case _kinds.Kind.NULL:
            return null;
          case _kinds.Kind.INT:
            return parseInt(valueNode.value, 10);
          case _kinds.Kind.FLOAT:
            return parseFloat(valueNode.value);
          case _kinds.Kind.STRING:
          case _kinds.Kind.ENUM:
          case _kinds.Kind.BOOLEAN:
            return valueNode.value;
          case _kinds.Kind.LIST:
            return valueNode.values.map(function(node) {
              return valueFromASTUntyped(node, variables);
            });
          case _kinds.Kind.OBJECT:
            return (0, _keyValMap.default)(valueNode.fields, function(field) {
              return field.name.value;
            }, function(field) {
              return valueFromASTUntyped(field.value, variables);
            });
          case _kinds.Kind.VARIABLE:
            var variableName = valueNode.name.value;
            return variables && !(0, _isInvalid.default)(variables[variableName]) ? variables[variableName] : void 0;
        }
        throw new Error("Unexpected value kind: " + valueNode.kind);
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/type/definition.js
  var require_definition = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/type/definition.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.isType = isType;
      exports.assertType = assertType;
      exports.isScalarType = isScalarType;
      exports.assertScalarType = assertScalarType;
      exports.isObjectType = isObjectType;
      exports.assertObjectType = assertObjectType;
      exports.isInterfaceType = isInterfaceType;
      exports.assertInterfaceType = assertInterfaceType;
      exports.isUnionType = isUnionType;
      exports.assertUnionType = assertUnionType;
      exports.isEnumType = isEnumType;
      exports.assertEnumType = assertEnumType;
      exports.isInputObjectType = isInputObjectType;
      exports.assertInputObjectType = assertInputObjectType;
      exports.isListType = isListType;
      exports.assertListType = assertListType;
      exports.isNonNullType = isNonNullType;
      exports.assertNonNullType = assertNonNullType;
      exports.isInputType = isInputType;
      exports.assertInputType = assertInputType;
      exports.isOutputType = isOutputType;
      exports.assertOutputType = assertOutputType;
      exports.isLeafType = isLeafType;
      exports.assertLeafType = assertLeafType;
      exports.isCompositeType = isCompositeType;
      exports.assertCompositeType = assertCompositeType;
      exports.isAbstractType = isAbstractType;
      exports.assertAbstractType = assertAbstractType;
      exports.GraphQLList = GraphQLList;
      exports.GraphQLNonNull = GraphQLNonNull;
      exports.isWrappingType = isWrappingType;
      exports.assertWrappingType = assertWrappingType;
      exports.isNullableType = isNullableType;
      exports.assertNullableType = assertNullableType;
      exports.getNullableType = getNullableType;
      exports.isNamedType = isNamedType;
      exports.assertNamedType = assertNamedType;
      exports.getNamedType = getNamedType;
      exports.isRequiredArgument = isRequiredArgument;
      exports.isRequiredInputField = isRequiredInputField;
      exports.GraphQLInputObjectType = exports.GraphQLEnumType = exports.GraphQLUnionType = exports.GraphQLInterfaceType = exports.GraphQLObjectType = exports.GraphQLScalarType = void 0;
      var _objectEntries = _interopRequireDefault(require_objectEntries());
      var _defineToJSON = _interopRequireDefault(require_defineToJSON());
      var _defineToStringTag = _interopRequireDefault(require_defineToStringTag());
      var _instanceOf = _interopRequireDefault(require_instanceOf());
      var _inspect = _interopRequireDefault(require_inspect());
      var _invariant = _interopRequireDefault(require_invariant());
      var _keyMap = _interopRequireDefault(require_keyMap());
      var _mapValue = _interopRequireDefault(require_mapValue());
      var _kinds = require_kinds();
      var _valueFromASTUntyped = require_valueFromASTUntyped();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function _typeof(obj) {
        if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
          _typeof = function _typeof2(obj2) {
            return typeof obj2;
          };
        } else {
          _typeof = function _typeof2(obj2) {
            return obj2 && typeof Symbol === "function" && obj2.constructor === Symbol && obj2 !== Symbol.prototype ? "symbol" : typeof obj2;
          };
        }
        return _typeof(obj);
      }
      function _objectSpread(target) {
        for (var i = 1; i < arguments.length; i++) {
          var source = arguments[i] != null ? arguments[i] : {};
          var ownKeys = Object.keys(source);
          if (typeof Object.getOwnPropertySymbols === "function") {
            ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
              return Object.getOwnPropertyDescriptor(source, sym).enumerable;
            }));
          }
          ownKeys.forEach(function(key) {
            _defineProperty(target, key, source[key]);
          });
        }
        return target;
      }
      function _defineProperty(obj, key, value) {
        if (key in obj) {
          Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
        } else {
          obj[key] = value;
        }
        return obj;
      }
      function isType(type) {
        return isScalarType(type) || isObjectType(type) || isInterfaceType(type) || isUnionType(type) || isEnumType(type) || isInputObjectType(type) || isListType(type) || isNonNullType(type);
      }
      function assertType(type) {
        !isType(type) ? (0, _invariant.default)(0, "Expected ".concat((0, _inspect.default)(type), " to be a GraphQL type.")) : void 0;
        return type;
      }
      function isScalarType(type) {
        return (0, _instanceOf.default)(type, GraphQLScalarType);
      }
      function assertScalarType(type) {
        !isScalarType(type) ? (0, _invariant.default)(0, "Expected ".concat((0, _inspect.default)(type), " to be a GraphQL Scalar type.")) : void 0;
        return type;
      }
      function isObjectType(type) {
        return (0, _instanceOf.default)(type, GraphQLObjectType);
      }
      function assertObjectType(type) {
        !isObjectType(type) ? (0, _invariant.default)(0, "Expected ".concat((0, _inspect.default)(type), " to be a GraphQL Object type.")) : void 0;
        return type;
      }
      function isInterfaceType(type) {
        return (0, _instanceOf.default)(type, GraphQLInterfaceType);
      }
      function assertInterfaceType(type) {
        !isInterfaceType(type) ? (0, _invariant.default)(0, "Expected ".concat((0, _inspect.default)(type), " to be a GraphQL Interface type.")) : void 0;
        return type;
      }
      function isUnionType(type) {
        return (0, _instanceOf.default)(type, GraphQLUnionType);
      }
      function assertUnionType(type) {
        !isUnionType(type) ? (0, _invariant.default)(0, "Expected ".concat((0, _inspect.default)(type), " to be a GraphQL Union type.")) : void 0;
        return type;
      }
      function isEnumType(type) {
        return (0, _instanceOf.default)(type, GraphQLEnumType);
      }
      function assertEnumType(type) {
        !isEnumType(type) ? (0, _invariant.default)(0, "Expected ".concat((0, _inspect.default)(type), " to be a GraphQL Enum type.")) : void 0;
        return type;
      }
      function isInputObjectType(type) {
        return (0, _instanceOf.default)(type, GraphQLInputObjectType);
      }
      function assertInputObjectType(type) {
        !isInputObjectType(type) ? (0, _invariant.default)(0, "Expected ".concat((0, _inspect.default)(type), " to be a GraphQL Input Object type.")) : void 0;
        return type;
      }
      function isListType(type) {
        return (0, _instanceOf.default)(type, GraphQLList);
      }
      function assertListType(type) {
        !isListType(type) ? (0, _invariant.default)(0, "Expected ".concat((0, _inspect.default)(type), " to be a GraphQL List type.")) : void 0;
        return type;
      }
      function isNonNullType(type) {
        return (0, _instanceOf.default)(type, GraphQLNonNull);
      }
      function assertNonNullType(type) {
        !isNonNullType(type) ? (0, _invariant.default)(0, "Expected ".concat((0, _inspect.default)(type), " to be a GraphQL Non-Null type.")) : void 0;
        return type;
      }
      function isInputType(type) {
        return isScalarType(type) || isEnumType(type) || isInputObjectType(type) || isWrappingType(type) && isInputType(type.ofType);
      }
      function assertInputType(type) {
        !isInputType(type) ? (0, _invariant.default)(0, "Expected ".concat((0, _inspect.default)(type), " to be a GraphQL input type.")) : void 0;
        return type;
      }
      function isOutputType(type) {
        return isScalarType(type) || isObjectType(type) || isInterfaceType(type) || isUnionType(type) || isEnumType(type) || isWrappingType(type) && isOutputType(type.ofType);
      }
      function assertOutputType(type) {
        !isOutputType(type) ? (0, _invariant.default)(0, "Expected ".concat((0, _inspect.default)(type), " to be a GraphQL output type.")) : void 0;
        return type;
      }
      function isLeafType(type) {
        return isScalarType(type) || isEnumType(type);
      }
      function assertLeafType(type) {
        !isLeafType(type) ? (0, _invariant.default)(0, "Expected ".concat((0, _inspect.default)(type), " to be a GraphQL leaf type.")) : void 0;
        return type;
      }
      function isCompositeType(type) {
        return isObjectType(type) || isInterfaceType(type) || isUnionType(type);
      }
      function assertCompositeType(type) {
        !isCompositeType(type) ? (0, _invariant.default)(0, "Expected ".concat((0, _inspect.default)(type), " to be a GraphQL composite type.")) : void 0;
        return type;
      }
      function isAbstractType(type) {
        return isInterfaceType(type) || isUnionType(type);
      }
      function assertAbstractType(type) {
        !isAbstractType(type) ? (0, _invariant.default)(0, "Expected ".concat((0, _inspect.default)(type), " to be a GraphQL abstract type.")) : void 0;
        return type;
      }
      function GraphQLList(ofType) {
        if (this instanceof GraphQLList) {
          this.ofType = assertType(ofType);
        } else {
          return new GraphQLList(ofType);
        }
      }
      GraphQLList.prototype.toString = function toString() {
        return "[" + String(this.ofType) + "]";
      };
      (0, _defineToJSON.default)(GraphQLList);
      function GraphQLNonNull(ofType) {
        if (this instanceof GraphQLNonNull) {
          this.ofType = assertNullableType(ofType);
        } else {
          return new GraphQLNonNull(ofType);
        }
      }
      GraphQLNonNull.prototype.toString = function toString() {
        return String(this.ofType) + "!";
      };
      (0, _defineToJSON.default)(GraphQLNonNull);
      function isWrappingType(type) {
        return isListType(type) || isNonNullType(type);
      }
      function assertWrappingType(type) {
        !isWrappingType(type) ? (0, _invariant.default)(0, "Expected ".concat((0, _inspect.default)(type), " to be a GraphQL wrapping type.")) : void 0;
        return type;
      }
      function isNullableType(type) {
        return isType(type) && !isNonNullType(type);
      }
      function assertNullableType(type) {
        !isNullableType(type) ? (0, _invariant.default)(0, "Expected ".concat((0, _inspect.default)(type), " to be a GraphQL nullable type.")) : void 0;
        return type;
      }
      function getNullableType(type) {
        if (type) {
          return isNonNullType(type) ? type.ofType : type;
        }
      }
      function isNamedType(type) {
        return isScalarType(type) || isObjectType(type) || isInterfaceType(type) || isUnionType(type) || isEnumType(type) || isInputObjectType(type);
      }
      function assertNamedType(type) {
        !isNamedType(type) ? (0, _invariant.default)(0, "Expected ".concat((0, _inspect.default)(type), " to be a GraphQL named type.")) : void 0;
        return type;
      }
      function getNamedType(type) {
        if (type) {
          var unwrappedType = type;
          while (isWrappingType(unwrappedType)) {
            unwrappedType = unwrappedType.ofType;
          }
          return unwrappedType;
        }
      }
      function resolveThunk(thunk) {
        return typeof thunk === "function" ? thunk() : thunk;
      }
      var GraphQLScalarType = /* @__PURE__ */ function() {
        function GraphQLScalarType2(config) {
          this.name = config.name;
          this.description = config.description;
          this.serialize = config.serialize;
          this.parseValue = config.parseValue || function(value) {
            return value;
          };
          this.parseLiteral = config.parseLiteral || _valueFromASTUntyped.valueFromASTUntyped;
          this.astNode = config.astNode;
          this.extensionASTNodes = config.extensionASTNodes;
          !(typeof config.name === "string") ? (0, _invariant.default)(0, "Must provide name.") : void 0;
          !(typeof config.serialize === "function") ? (0, _invariant.default)(0, "".concat(this.name, ' must provide "serialize" function. If this custom Scalar ') + 'is also used as an input type, ensure "parseValue" and "parseLiteral" functions are also provided.') : void 0;
          if (config.parseValue || config.parseLiteral) {
            !(typeof config.parseValue === "function" && typeof config.parseLiteral === "function") ? (0, _invariant.default)(0, "".concat(this.name, ' must provide both "parseValue" and "parseLiteral" ') + "functions.") : void 0;
          }
        }
        var _proto = GraphQLScalarType2.prototype;
        _proto.toString = function toString() {
          return this.name;
        };
        return GraphQLScalarType2;
      }();
      exports.GraphQLScalarType = GraphQLScalarType;
      (0, _defineToStringTag.default)(GraphQLScalarType);
      (0, _defineToJSON.default)(GraphQLScalarType);
      var GraphQLObjectType = /* @__PURE__ */ function() {
        function GraphQLObjectType2(config) {
          this.name = config.name;
          this.description = config.description;
          this.astNode = config.astNode;
          this.extensionASTNodes = config.extensionASTNodes;
          this.isTypeOf = config.isTypeOf;
          this._fields = defineFieldMap.bind(void 0, config);
          this._interfaces = defineInterfaces.bind(void 0, config);
          !(typeof config.name === "string") ? (0, _invariant.default)(0, "Must provide name.") : void 0;
          !(config.isTypeOf == null || typeof config.isTypeOf === "function") ? (0, _invariant.default)(0, "".concat(this.name, ' must provide "isTypeOf" as a function, ') + "but got: ".concat((0, _inspect.default)(config.isTypeOf), ".")) : void 0;
        }
        var _proto2 = GraphQLObjectType2.prototype;
        _proto2.getFields = function getFields() {
          if (typeof this._fields === "function") {
            this._fields = this._fields();
          }
          return this._fields;
        };
        _proto2.getInterfaces = function getInterfaces() {
          if (typeof this._interfaces === "function") {
            this._interfaces = this._interfaces();
          }
          return this._interfaces;
        };
        _proto2.toString = function toString() {
          return this.name;
        };
        return GraphQLObjectType2;
      }();
      exports.GraphQLObjectType = GraphQLObjectType;
      (0, _defineToStringTag.default)(GraphQLObjectType);
      (0, _defineToJSON.default)(GraphQLObjectType);
      function defineInterfaces(config) {
        var interfaces = resolveThunk(config.interfaces) || [];
        !Array.isArray(interfaces) ? (0, _invariant.default)(0, "".concat(config.name, " interfaces must be an Array or a function which returns ") + "an Array.") : void 0;
        return interfaces;
      }
      function defineFieldMap(config) {
        var fieldMap = resolveThunk(config.fields) || {};
        !isPlainObj(fieldMap) ? (0, _invariant.default)(0, "".concat(config.name, " fields must be an object with field names as keys or a ") + "function which returns such an object.") : void 0;
        return (0, _mapValue.default)(fieldMap, function(fieldConfig, fieldName) {
          !isPlainObj(fieldConfig) ? (0, _invariant.default)(0, "".concat(config.name, ".").concat(fieldName, " field config must be an object")) : void 0;
          !!fieldConfig.hasOwnProperty("isDeprecated") ? (0, _invariant.default)(0, "".concat(config.name, ".").concat(fieldName, ' should provide "deprecationReason" ') + 'instead of "isDeprecated".') : void 0;
          !(fieldConfig.resolve == null || typeof fieldConfig.resolve === "function") ? (0, _invariant.default)(0, "".concat(config.name, ".").concat(fieldName, " field resolver must be a function if ") + "provided, but got: ".concat((0, _inspect.default)(fieldConfig.resolve), ".")) : void 0;
          var argsConfig = fieldConfig.args || {};
          !isPlainObj(argsConfig) ? (0, _invariant.default)(0, "".concat(config.name, ".").concat(fieldName, " args must be an object with argument ") + "names as keys.") : void 0;
          var args = (0, _objectEntries.default)(argsConfig).map(function(_ref) {
            var argName = _ref[0], arg = _ref[1];
            return {
              name: argName,
              description: arg.description === void 0 ? null : arg.description,
              type: arg.type,
              defaultValue: arg.defaultValue,
              astNode: arg.astNode
            };
          });
          return _objectSpread({}, fieldConfig, {
            isDeprecated: Boolean(fieldConfig.deprecationReason),
            name: fieldName,
            args
          });
        });
      }
      function isPlainObj(obj) {
        return obj && _typeof(obj) === "object" && !Array.isArray(obj);
      }
      function isRequiredArgument(arg) {
        return isNonNullType(arg.type) && arg.defaultValue === void 0;
      }
      var GraphQLInterfaceType = /* @__PURE__ */ function() {
        function GraphQLInterfaceType2(config) {
          this.name = config.name;
          this.description = config.description;
          this.astNode = config.astNode;
          this.extensionASTNodes = config.extensionASTNodes;
          this.resolveType = config.resolveType;
          this._fields = defineFieldMap.bind(void 0, config);
          !(typeof config.name === "string") ? (0, _invariant.default)(0, "Must provide name.") : void 0;
          !(config.resolveType == null || typeof config.resolveType === "function") ? (0, _invariant.default)(0, "".concat(this.name, ' must provide "resolveType" as a function, ') + "but got: ".concat((0, _inspect.default)(config.resolveType), ".")) : void 0;
        }
        var _proto3 = GraphQLInterfaceType2.prototype;
        _proto3.getFields = function getFields() {
          if (typeof this._fields === "function") {
            this._fields = this._fields();
          }
          return this._fields;
        };
        _proto3.toString = function toString() {
          return this.name;
        };
        return GraphQLInterfaceType2;
      }();
      exports.GraphQLInterfaceType = GraphQLInterfaceType;
      (0, _defineToStringTag.default)(GraphQLInterfaceType);
      (0, _defineToJSON.default)(GraphQLInterfaceType);
      var GraphQLUnionType = /* @__PURE__ */ function() {
        function GraphQLUnionType2(config) {
          this.name = config.name;
          this.description = config.description;
          this.astNode = config.astNode;
          this.extensionASTNodes = config.extensionASTNodes;
          this.resolveType = config.resolveType;
          this._types = defineTypes.bind(void 0, config);
          !(typeof config.name === "string") ? (0, _invariant.default)(0, "Must provide name.") : void 0;
          !(config.resolveType == null || typeof config.resolveType === "function") ? (0, _invariant.default)(0, "".concat(this.name, ' must provide "resolveType" as a function, ') + "but got: ".concat((0, _inspect.default)(config.resolveType), ".")) : void 0;
        }
        var _proto4 = GraphQLUnionType2.prototype;
        _proto4.getTypes = function getTypes() {
          if (typeof this._types === "function") {
            this._types = this._types();
          }
          return this._types;
        };
        _proto4.toString = function toString() {
          return this.name;
        };
        return GraphQLUnionType2;
      }();
      exports.GraphQLUnionType = GraphQLUnionType;
      (0, _defineToStringTag.default)(GraphQLUnionType);
      (0, _defineToJSON.default)(GraphQLUnionType);
      function defineTypes(config) {
        var types = resolveThunk(config.types) || [];
        !Array.isArray(types) ? (0, _invariant.default)(0, "Must provide Array of types or a function which returns " + "such an array for Union ".concat(config.name, ".")) : void 0;
        return types;
      }
      var GraphQLEnumType = /* @__PURE__ */ function() {
        function GraphQLEnumType2(config) {
          this.name = config.name;
          this.description = config.description;
          this.astNode = config.astNode;
          this.extensionASTNodes = config.extensionASTNodes;
          this._values = defineEnumValues(this, config.values);
          this._valueLookup = new Map(this._values.map(function(enumValue) {
            return [enumValue.value, enumValue];
          }));
          this._nameLookup = (0, _keyMap.default)(this._values, function(value) {
            return value.name;
          });
          !(typeof config.name === "string") ? (0, _invariant.default)(0, "Must provide name.") : void 0;
        }
        var _proto5 = GraphQLEnumType2.prototype;
        _proto5.getValues = function getValues() {
          return this._values;
        };
        _proto5.getValue = function getValue(name) {
          return this._nameLookup[name];
        };
        _proto5.serialize = function serialize(value) {
          var enumValue = this._valueLookup.get(value);
          if (enumValue) {
            return enumValue.name;
          }
        };
        _proto5.parseValue = function parseValue(value) {
          if (typeof value === "string") {
            var enumValue = this.getValue(value);
            if (enumValue) {
              return enumValue.value;
            }
          }
        };
        _proto5.parseLiteral = function parseLiteral(valueNode, _variables) {
          if (valueNode.kind === _kinds.Kind.ENUM) {
            var enumValue = this.getValue(valueNode.value);
            if (enumValue) {
              return enumValue.value;
            }
          }
        };
        _proto5.toString = function toString() {
          return this.name;
        };
        return GraphQLEnumType2;
      }();
      exports.GraphQLEnumType = GraphQLEnumType;
      (0, _defineToStringTag.default)(GraphQLEnumType);
      (0, _defineToJSON.default)(GraphQLEnumType);
      function defineEnumValues(type, valueMap) {
        !isPlainObj(valueMap) ? (0, _invariant.default)(0, "".concat(type.name, " values must be an object with value names as keys.")) : void 0;
        return (0, _objectEntries.default)(valueMap).map(function(_ref2) {
          var valueName = _ref2[0], value = _ref2[1];
          !isPlainObj(value) ? (0, _invariant.default)(0, "".concat(type.name, ".").concat(valueName, ' must refer to an object with a "value" key ') + "representing an internal value but got: ".concat((0, _inspect.default)(value), ".")) : void 0;
          !!value.hasOwnProperty("isDeprecated") ? (0, _invariant.default)(0, "".concat(type.name, ".").concat(valueName, ' should provide "deprecationReason" instead ') + 'of "isDeprecated".') : void 0;
          return {
            name: valueName,
            description: value.description,
            isDeprecated: Boolean(value.deprecationReason),
            deprecationReason: value.deprecationReason,
            astNode: value.astNode,
            value: value.hasOwnProperty("value") ? value.value : valueName
          };
        });
      }
      var GraphQLInputObjectType = /* @__PURE__ */ function() {
        function GraphQLInputObjectType2(config) {
          this.name = config.name;
          this.description = config.description;
          this.astNode = config.astNode;
          this.extensionASTNodes = config.extensionASTNodes;
          this._fields = defineInputFieldMap.bind(void 0, config);
          !(typeof config.name === "string") ? (0, _invariant.default)(0, "Must provide name.") : void 0;
        }
        var _proto6 = GraphQLInputObjectType2.prototype;
        _proto6.getFields = function getFields() {
          if (typeof this._fields === "function") {
            this._fields = this._fields();
          }
          return this._fields;
        };
        _proto6.toString = function toString() {
          return this.name;
        };
        return GraphQLInputObjectType2;
      }();
      exports.GraphQLInputObjectType = GraphQLInputObjectType;
      (0, _defineToStringTag.default)(GraphQLInputObjectType);
      (0, _defineToJSON.default)(GraphQLInputObjectType);
      function defineInputFieldMap(config) {
        var fieldMap = resolveThunk(config.fields) || {};
        !isPlainObj(fieldMap) ? (0, _invariant.default)(0, "".concat(config.name, " fields must be an object with field names as keys or a ") + "function which returns such an object.") : void 0;
        return (0, _mapValue.default)(fieldMap, function(fieldConfig, fieldName) {
          !!fieldConfig.hasOwnProperty("resolve") ? (0, _invariant.default)(0, "".concat(config.name, ".").concat(fieldName, " field has a resolve property, but ") + "Input Types cannot define resolvers.") : void 0;
          return _objectSpread({}, fieldConfig, {
            name: fieldName
          });
        });
      }
      function isRequiredInputField(field) {
        return isNonNullType(field.type) && field.defaultValue === void 0;
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/polyfills/isFinite.js
  var require_isFinite = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/polyfills/isFinite.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = void 0;
      var isFinite2 = Number.isFinite || function(value) {
        return typeof value === "number" && isFinite2(value);
      };
      var _default = isFinite2;
      exports.default = _default;
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/polyfills/isInteger.js
  var require_isInteger = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/polyfills/isInteger.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = void 0;
      var isInteger = Number.isInteger || function(value) {
        return typeof value === "number" && isFinite(value) && Math.floor(value) === value;
      };
      var _default = isInteger;
      exports.default = _default;
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/type/scalars.js
  var require_scalars = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/type/scalars.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.isSpecifiedScalarType = isSpecifiedScalarType;
      exports.specifiedScalarTypes = exports.GraphQLID = exports.GraphQLBoolean = exports.GraphQLString = exports.GraphQLFloat = exports.GraphQLInt = void 0;
      var _isFinite = _interopRequireDefault(require_isFinite());
      var _isInteger = _interopRequireDefault(require_isInteger());
      var _inspect = _interopRequireDefault(require_inspect());
      var _definition = require_definition();
      var _kinds = require_kinds();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function _typeof(obj) {
        if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
          _typeof = function _typeof2(obj2) {
            return typeof obj2;
          };
        } else {
          _typeof = function _typeof2(obj2) {
            return obj2 && typeof Symbol === "function" && obj2.constructor === Symbol && obj2 !== Symbol.prototype ? "symbol" : typeof obj2;
          };
        }
        return _typeof(obj);
      }
      var MAX_INT = 2147483647;
      var MIN_INT = -2147483648;
      function serializeInt(value) {
        if (typeof value === "boolean") {
          return value ? 1 : 0;
        }
        var num = value;
        if (typeof value === "string" && value !== "") {
          num = Number(value);
        }
        if (!(0, _isInteger.default)(num)) {
          throw new TypeError("Int cannot represent non-integer value: ".concat((0, _inspect.default)(value)));
        }
        if (num > MAX_INT || num < MIN_INT) {
          throw new TypeError("Int cannot represent non 32-bit signed integer value: ".concat((0, _inspect.default)(value)));
        }
        return num;
      }
      function coerceInt(value) {
        if (!(0, _isInteger.default)(value)) {
          throw new TypeError("Int cannot represent non-integer value: ".concat((0, _inspect.default)(value)));
        }
        if (value > MAX_INT || value < MIN_INT) {
          throw new TypeError("Int cannot represent non 32-bit signed integer value: ".concat((0, _inspect.default)(value)));
        }
        return value;
      }
      var GraphQLInt = new _definition.GraphQLScalarType({
        name: "Int",
        description: "The `Int` scalar type represents non-fractional signed whole numeric values. Int can represent values between -(2^31) and 2^31 - 1. ",
        serialize: serializeInt,
        parseValue: coerceInt,
        parseLiteral: function parseLiteral(ast) {
          if (ast.kind === _kinds.Kind.INT) {
            var num = parseInt(ast.value, 10);
            if (num <= MAX_INT && num >= MIN_INT) {
              return num;
            }
          }
          return void 0;
        }
      });
      exports.GraphQLInt = GraphQLInt;
      function serializeFloat(value) {
        if (typeof value === "boolean") {
          return value ? 1 : 0;
        }
        var num = value;
        if (typeof value === "string" && value !== "") {
          num = Number(value);
        }
        if (!(0, _isFinite.default)(num)) {
          throw new TypeError("Float cannot represent non numeric value: ".concat((0, _inspect.default)(value)));
        }
        return num;
      }
      function coerceFloat(value) {
        if (!(0, _isFinite.default)(value)) {
          throw new TypeError("Float cannot represent non numeric value: ".concat((0, _inspect.default)(value)));
        }
        return value;
      }
      var GraphQLFloat = new _definition.GraphQLScalarType({
        name: "Float",
        description: "The `Float` scalar type represents signed double-precision fractional values as specified by [IEEE 754](https://en.wikipedia.org/wiki/IEEE_floating_point). ",
        serialize: serializeFloat,
        parseValue: coerceFloat,
        parseLiteral: function parseLiteral(ast) {
          return ast.kind === _kinds.Kind.FLOAT || ast.kind === _kinds.Kind.INT ? parseFloat(ast.value) : void 0;
        }
      });
      exports.GraphQLFloat = GraphQLFloat;
      function serializeObject(value) {
        if (_typeof(value) === "object" && value !== null) {
          if (typeof value.valueOf === "function") {
            var valueOfResult = value.valueOf();
            if (_typeof(valueOfResult) !== "object") {
              return valueOfResult;
            }
          }
          if (typeof value.toJSON === "function") {
            return value.toJSON();
          }
        }
        return value;
      }
      function serializeString(rawValue) {
        var value = serializeObject(rawValue);
        if (typeof value === "string") {
          return value;
        }
        if (typeof value === "boolean") {
          return value ? "true" : "false";
        }
        if ((0, _isFinite.default)(value)) {
          return value.toString();
        }
        throw new TypeError("String cannot represent value: ".concat((0, _inspect.default)(rawValue)));
      }
      function coerceString(value) {
        if (typeof value !== "string") {
          throw new TypeError("String cannot represent a non string value: ".concat((0, _inspect.default)(value)));
        }
        return value;
      }
      var GraphQLString = new _definition.GraphQLScalarType({
        name: "String",
        description: "The `String` scalar type represents textual data, represented as UTF-8 character sequences. The String type is most often used by GraphQL to represent free-form human-readable text.",
        serialize: serializeString,
        parseValue: coerceString,
        parseLiteral: function parseLiteral(ast) {
          return ast.kind === _kinds.Kind.STRING ? ast.value : void 0;
        }
      });
      exports.GraphQLString = GraphQLString;
      function serializeBoolean(value) {
        if (typeof value === "boolean") {
          return value;
        }
        if ((0, _isFinite.default)(value)) {
          return value !== 0;
        }
        throw new TypeError("Boolean cannot represent a non boolean value: ".concat((0, _inspect.default)(value)));
      }
      function coerceBoolean(value) {
        if (typeof value !== "boolean") {
          throw new TypeError("Boolean cannot represent a non boolean value: ".concat((0, _inspect.default)(value)));
        }
        return value;
      }
      var GraphQLBoolean = new _definition.GraphQLScalarType({
        name: "Boolean",
        description: "The `Boolean` scalar type represents `true` or `false`.",
        serialize: serializeBoolean,
        parseValue: coerceBoolean,
        parseLiteral: function parseLiteral(ast) {
          return ast.kind === _kinds.Kind.BOOLEAN ? ast.value : void 0;
        }
      });
      exports.GraphQLBoolean = GraphQLBoolean;
      function serializeID(rawValue) {
        var value = serializeObject(rawValue);
        if (typeof value === "string") {
          return value;
        }
        if ((0, _isInteger.default)(value)) {
          return String(value);
        }
        throw new TypeError("ID cannot represent value: ".concat((0, _inspect.default)(rawValue)));
      }
      function coerceID(value) {
        if (typeof value === "string") {
          return value;
        }
        if ((0, _isInteger.default)(value)) {
          return value.toString();
        }
        throw new TypeError("ID cannot represent value: ".concat((0, _inspect.default)(value)));
      }
      var GraphQLID = new _definition.GraphQLScalarType({
        name: "ID",
        description: 'The `ID` scalar type represents a unique identifier, often used to refetch an object or as key for a cache. The ID type appears in a JSON response as a String; however, it is not intended to be human-readable. When expected as an input type, any string (such as `"4"`) or integer (such as `4`) input value will be accepted as an ID.',
        serialize: serializeID,
        parseValue: coerceID,
        parseLiteral: function parseLiteral(ast) {
          return ast.kind === _kinds.Kind.STRING || ast.kind === _kinds.Kind.INT ? ast.value : void 0;
        }
      });
      exports.GraphQLID = GraphQLID;
      var specifiedScalarTypes = [GraphQLString, GraphQLInt, GraphQLFloat, GraphQLBoolean, GraphQLID];
      exports.specifiedScalarTypes = specifiedScalarTypes;
      function isSpecifiedScalarType(type) {
        return (0, _definition.isNamedType)(type) && // Would prefer to use specifiedScalarTypes.some(), however %checks needs
        // a simple expression.
        (type.name === GraphQLString.name || type.name === GraphQLInt.name || type.name === GraphQLFloat.name || type.name === GraphQLBoolean.name || type.name === GraphQLID.name);
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/language/directiveLocation.js
  var require_directiveLocation = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/language/directiveLocation.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.DirectiveLocation = void 0;
      var DirectiveLocation = Object.freeze({
        // Request Definitions
        QUERY: "QUERY",
        MUTATION: "MUTATION",
        SUBSCRIPTION: "SUBSCRIPTION",
        FIELD: "FIELD",
        FRAGMENT_DEFINITION: "FRAGMENT_DEFINITION",
        FRAGMENT_SPREAD: "FRAGMENT_SPREAD",
        INLINE_FRAGMENT: "INLINE_FRAGMENT",
        VARIABLE_DEFINITION: "VARIABLE_DEFINITION",
        // Type System Definitions
        SCHEMA: "SCHEMA",
        SCALAR: "SCALAR",
        OBJECT: "OBJECT",
        FIELD_DEFINITION: "FIELD_DEFINITION",
        ARGUMENT_DEFINITION: "ARGUMENT_DEFINITION",
        INTERFACE: "INTERFACE",
        UNION: "UNION",
        ENUM: "ENUM",
        ENUM_VALUE: "ENUM_VALUE",
        INPUT_OBJECT: "INPUT_OBJECT",
        INPUT_FIELD_DEFINITION: "INPUT_FIELD_DEFINITION"
      });
      exports.DirectiveLocation = DirectiveLocation;
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/type/directives.js
  var require_directives = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/type/directives.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.isDirective = isDirective;
      exports.assertDirective = assertDirective;
      exports.isSpecifiedDirective = isSpecifiedDirective;
      exports.specifiedDirectives = exports.GraphQLDeprecatedDirective = exports.DEFAULT_DEPRECATION_REASON = exports.GraphQLSkipDirective = exports.GraphQLIncludeDirective = exports.GraphQLDirective = void 0;
      var _objectEntries = _interopRequireDefault(require_objectEntries());
      var _definition = require_definition();
      var _scalars = require_scalars();
      var _defineToStringTag = _interopRequireDefault(require_defineToStringTag());
      var _defineToJSON = _interopRequireDefault(require_defineToJSON());
      var _instanceOf = _interopRequireDefault(require_instanceOf());
      var _invariant = _interopRequireDefault(require_invariant());
      var _inspect = _interopRequireDefault(require_inspect());
      var _directiveLocation = require_directiveLocation();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function _typeof(obj) {
        if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
          _typeof = function _typeof2(obj2) {
            return typeof obj2;
          };
        } else {
          _typeof = function _typeof2(obj2) {
            return obj2 && typeof Symbol === "function" && obj2.constructor === Symbol && obj2 !== Symbol.prototype ? "symbol" : typeof obj2;
          };
        }
        return _typeof(obj);
      }
      function isDirective(directive) {
        return (0, _instanceOf.default)(directive, GraphQLDirective);
      }
      function assertDirective(directive) {
        !isDirective(directive) ? (0, _invariant.default)(0, "Expected ".concat((0, _inspect.default)(directive), " to be a GraphQL directive.")) : void 0;
        return directive;
      }
      var GraphQLDirective = /* @__PURE__ */ function() {
        function GraphQLDirective2(config) {
          this.name = config.name;
          this.description = config.description;
          this.locations = config.locations;
          this.astNode = config.astNode;
          !config.name ? (0, _invariant.default)(0, "Directive must be named.") : void 0;
          !Array.isArray(config.locations) ? (0, _invariant.default)(0, "@".concat(config.name, " locations must be an Array.")) : void 0;
          var args = config.args || {};
          !(_typeof(args) === "object" && !Array.isArray(args)) ? (0, _invariant.default)(0, "@".concat(config.name, " args must be an object with argument names as keys.")) : void 0;
          this.args = (0, _objectEntries.default)(args).map(function(_ref) {
            var argName = _ref[0], arg = _ref[1];
            return {
              name: argName,
              description: arg.description === void 0 ? null : arg.description,
              type: arg.type,
              defaultValue: arg.defaultValue,
              astNode: arg.astNode
            };
          });
        }
        var _proto = GraphQLDirective2.prototype;
        _proto.toString = function toString() {
          return "@" + this.name;
        };
        return GraphQLDirective2;
      }();
      exports.GraphQLDirective = GraphQLDirective;
      (0, _defineToStringTag.default)(GraphQLDirective);
      (0, _defineToJSON.default)(GraphQLDirective);
      var GraphQLIncludeDirective = new GraphQLDirective({
        name: "include",
        description: "Directs the executor to include this field or fragment only when the `if` argument is true.",
        locations: [_directiveLocation.DirectiveLocation.FIELD, _directiveLocation.DirectiveLocation.FRAGMENT_SPREAD, _directiveLocation.DirectiveLocation.INLINE_FRAGMENT],
        args: {
          if: {
            type: (0, _definition.GraphQLNonNull)(_scalars.GraphQLBoolean),
            description: "Included when true."
          }
        }
      });
      exports.GraphQLIncludeDirective = GraphQLIncludeDirective;
      var GraphQLSkipDirective = new GraphQLDirective({
        name: "skip",
        description: "Directs the executor to skip this field or fragment when the `if` argument is true.",
        locations: [_directiveLocation.DirectiveLocation.FIELD, _directiveLocation.DirectiveLocation.FRAGMENT_SPREAD, _directiveLocation.DirectiveLocation.INLINE_FRAGMENT],
        args: {
          if: {
            type: (0, _definition.GraphQLNonNull)(_scalars.GraphQLBoolean),
            description: "Skipped when true."
          }
        }
      });
      exports.GraphQLSkipDirective = GraphQLSkipDirective;
      var DEFAULT_DEPRECATION_REASON = "No longer supported";
      exports.DEFAULT_DEPRECATION_REASON = DEFAULT_DEPRECATION_REASON;
      var GraphQLDeprecatedDirective = new GraphQLDirective({
        name: "deprecated",
        description: "Marks an element of a GraphQL schema as no longer supported.",
        locations: [_directiveLocation.DirectiveLocation.FIELD_DEFINITION, _directiveLocation.DirectiveLocation.ENUM_VALUE],
        args: {
          reason: {
            type: _scalars.GraphQLString,
            description: "Explains why this element was deprecated, usually also including a suggestion for how to access supported similar data. Formatted using the Markdown syntax (as specified by [CommonMark](https://commonmark.org/).",
            defaultValue: DEFAULT_DEPRECATION_REASON
          }
        }
      });
      exports.GraphQLDeprecatedDirective = GraphQLDeprecatedDirective;
      var specifiedDirectives = [GraphQLIncludeDirective, GraphQLSkipDirective, GraphQLDeprecatedDirective];
      exports.specifiedDirectives = specifiedDirectives;
      function isSpecifiedDirective(directive) {
        return specifiedDirectives.some(function(specifiedDirective) {
          return specifiedDirective.name === directive.name;
        });
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/iterall/index.js
  var require_iterall = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/iterall/index.js"(exports) {
      "use strict";
      exports.isIterable = isIterable;
      exports.isArrayLike = isArrayLike;
      exports.isCollection = isCollection;
      exports.getIterator = getIterator;
      exports.getIteratorMethod = getIteratorMethod;
      exports.createIterator = createIterator;
      exports.forEach = forEach;
      exports.isAsyncIterable = isAsyncIterable;
      exports.getAsyncIterator = getAsyncIterator;
      exports.getAsyncIteratorMethod = getAsyncIteratorMethod;
      exports.createAsyncIterator = createAsyncIterator;
      exports.forAwaitEach = forAwaitEach;
      var SYMBOL = typeof Symbol === "function" ? Symbol : void 0;
      var SYMBOL_ITERATOR = SYMBOL && SYMBOL.iterator;
      var $$iterator = exports.$$iterator = SYMBOL_ITERATOR || "@@iterator";
      function isIterable(obj) {
        return !!getIteratorMethod(obj);
      }
      function isArrayLike(obj) {
        var length = obj != null && obj.length;
        return typeof length === "number" && length >= 0 && length % 1 === 0;
      }
      function isCollection(obj) {
        return Object(obj) === obj && (isArrayLike(obj) || isIterable(obj));
      }
      function getIterator(iterable) {
        var method = getIteratorMethod(iterable);
        if (method) {
          return method.call(iterable);
        }
      }
      function getIteratorMethod(iterable) {
        if (iterable != null) {
          var method = SYMBOL_ITERATOR && iterable[SYMBOL_ITERATOR] || iterable["@@iterator"];
          if (typeof method === "function") {
            return method;
          }
        }
      }
      function createIterator(collection) {
        if (collection != null) {
          var iterator = getIterator(collection);
          if (iterator) {
            return iterator;
          }
          if (isArrayLike(collection)) {
            return new ArrayLikeIterator(collection);
          }
        }
      }
      function ArrayLikeIterator(obj) {
        this._o = obj;
        this._i = 0;
      }
      ArrayLikeIterator.prototype[$$iterator] = function() {
        return this;
      };
      ArrayLikeIterator.prototype.next = function() {
        if (this._o === void 0 || this._i >= this._o.length) {
          this._o = void 0;
          return { value: void 0, done: true };
        }
        return { value: this._o[this._i++], done: false };
      };
      function forEach(collection, callback, thisArg) {
        if (collection != null) {
          if (typeof collection.forEach === "function") {
            return collection.forEach(callback, thisArg);
          }
          var i = 0;
          var iterator = getIterator(collection);
          if (iterator) {
            var step;
            while (!(step = iterator.next()).done) {
              callback.call(thisArg, step.value, i++, collection);
              if (i > 9999999) {
                throw new TypeError("Near-infinite iteration.");
              }
            }
          } else if (isArrayLike(collection)) {
            for (; i < collection.length; i++) {
              if (collection.hasOwnProperty(i)) {
                callback.call(thisArg, collection[i], i, collection);
              }
            }
          }
        }
      }
      var SYMBOL_ASYNC_ITERATOR = SYMBOL && SYMBOL.asyncIterator;
      var $$asyncIterator = exports.$$asyncIterator = SYMBOL_ASYNC_ITERATOR || "@@asyncIterator";
      function isAsyncIterable(obj) {
        return !!getAsyncIteratorMethod(obj);
      }
      function getAsyncIterator(asyncIterable) {
        var method = getAsyncIteratorMethod(asyncIterable);
        if (method) {
          return method.call(asyncIterable);
        }
      }
      function getAsyncIteratorMethod(asyncIterable) {
        if (asyncIterable != null) {
          var method = SYMBOL_ASYNC_ITERATOR && asyncIterable[SYMBOL_ASYNC_ITERATOR] || asyncIterable["@@asyncIterator"];
          if (typeof method === "function") {
            return method;
          }
        }
      }
      function createAsyncIterator(source) {
        if (source != null) {
          var asyncIterator = getAsyncIterator(source);
          if (asyncIterator) {
            return asyncIterator;
          }
          var iterator = createIterator(source);
          if (iterator) {
            return new AsyncFromSyncIterator(iterator);
          }
        }
      }
      function AsyncFromSyncIterator(iterator) {
        this._i = iterator;
      }
      AsyncFromSyncIterator.prototype[$$asyncIterator] = function() {
        return this;
      };
      AsyncFromSyncIterator.prototype.next = function(value) {
        return unwrapAsyncFromSync(this._i, "next", value);
      };
      AsyncFromSyncIterator.prototype.return = function(value) {
        return this._i.return ? unwrapAsyncFromSync(this._i, "return", value) : Promise.resolve({ value, done: true });
      };
      AsyncFromSyncIterator.prototype.throw = function(value) {
        return this._i.throw ? unwrapAsyncFromSync(this._i, "throw", value) : Promise.reject(value);
      };
      function unwrapAsyncFromSync(iterator, fn, value) {
        var step;
        return new Promise(function(resolve) {
          step = iterator[fn](value);
          resolve(step.value);
        }).then(function(value2) {
          return { value: value2, done: step.done };
        });
      }
      function forAwaitEach(source, callback, thisArg) {
        var asyncIterator = createAsyncIterator(source);
        if (asyncIterator) {
          var i = 0;
          return new Promise(function(resolve, reject) {
            function next() {
              asyncIterator.next().then(function(step) {
                if (!step.done) {
                  Promise.resolve(callback.call(thisArg, step.value, i++, source)).then(next).catch(reject);
                } else {
                  resolve();
                }
                return null;
              }).catch(reject);
              return null;
            }
            next();
          });
        }
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/isNullish.js
  var require_isNullish = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/isNullish.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = isNullish;
      function isNullish(value) {
        return value === null || value === void 0 || value !== value;
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/astFromValue.js
  var require_astFromValue = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/astFromValue.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.astFromValue = astFromValue;
      var _iterall = require_iterall();
      var _objectValues = _interopRequireDefault(require_objectValues());
      var _inspect = _interopRequireDefault(require_inspect());
      var _isNullish = _interopRequireDefault(require_isNullish());
      var _isInvalid = _interopRequireDefault(require_isInvalid());
      var _kinds = require_kinds();
      var _definition = require_definition();
      var _scalars = require_scalars();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function _typeof(obj) {
        if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
          _typeof = function _typeof2(obj2) {
            return typeof obj2;
          };
        } else {
          _typeof = function _typeof2(obj2) {
            return obj2 && typeof Symbol === "function" && obj2.constructor === Symbol && obj2 !== Symbol.prototype ? "symbol" : typeof obj2;
          };
        }
        return _typeof(obj);
      }
      function astFromValue(value, type) {
        if ((0, _definition.isNonNullType)(type)) {
          var astValue = astFromValue(value, type.ofType);
          if (astValue && astValue.kind === _kinds.Kind.NULL) {
            return null;
          }
          return astValue;
        }
        if (value === null) {
          return {
            kind: _kinds.Kind.NULL
          };
        }
        if ((0, _isInvalid.default)(value)) {
          return null;
        }
        if ((0, _definition.isListType)(type)) {
          var itemType = type.ofType;
          if ((0, _iterall.isCollection)(value)) {
            var valuesNodes = [];
            (0, _iterall.forEach)(value, function(item) {
              var itemNode = astFromValue(item, itemType);
              if (itemNode) {
                valuesNodes.push(itemNode);
              }
            });
            return {
              kind: _kinds.Kind.LIST,
              values: valuesNodes
            };
          }
          return astFromValue(value, itemType);
        }
        if ((0, _definition.isInputObjectType)(type)) {
          if (value === null || _typeof(value) !== "object") {
            return null;
          }
          var fields = (0, _objectValues.default)(type.getFields());
          var fieldNodes = [];
          var _iteratorNormalCompletion = true;
          var _didIteratorError = false;
          var _iteratorError = void 0;
          try {
            for (var _iterator = fields[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
              var field = _step.value;
              var fieldValue = astFromValue(value[field.name], field.type);
              if (fieldValue) {
                fieldNodes.push({
                  kind: _kinds.Kind.OBJECT_FIELD,
                  name: {
                    kind: _kinds.Kind.NAME,
                    value: field.name
                  },
                  value: fieldValue
                });
              }
            }
          } catch (err) {
            _didIteratorError = true;
            _iteratorError = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
              }
            } finally {
              if (_didIteratorError) {
                throw _iteratorError;
              }
            }
          }
          return {
            kind: _kinds.Kind.OBJECT,
            fields: fieldNodes
          };
        }
        if ((0, _definition.isScalarType)(type) || (0, _definition.isEnumType)(type)) {
          var serialized = type.serialize(value);
          if ((0, _isNullish.default)(serialized)) {
            return null;
          }
          if (typeof serialized === "boolean") {
            return {
              kind: _kinds.Kind.BOOLEAN,
              value: serialized
            };
          }
          if (typeof serialized === "number") {
            var stringNum = String(serialized);
            return integerStringRegExp.test(stringNum) ? {
              kind: _kinds.Kind.INT,
              value: stringNum
            } : {
              kind: _kinds.Kind.FLOAT,
              value: stringNum
            };
          }
          if (typeof serialized === "string") {
            if ((0, _definition.isEnumType)(type)) {
              return {
                kind: _kinds.Kind.ENUM,
                value: serialized
              };
            }
            if (type === _scalars.GraphQLID && integerStringRegExp.test(serialized)) {
              return {
                kind: _kinds.Kind.INT,
                value: serialized
              };
            }
            return {
              kind: _kinds.Kind.STRING,
              value: serialized
            };
          }
          throw new TypeError("Cannot convert value to AST: ".concat((0, _inspect.default)(serialized)));
        }
        throw new Error("Unknown type: ".concat(type, "."));
      }
      var integerStringRegExp = /^-?(0|[1-9][0-9]*)$/;
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/language/visitor.js
  var require_visitor = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/language/visitor.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.visit = visit;
      exports.visitInParallel = visitInParallel;
      exports.visitWithTypeInfo = visitWithTypeInfo;
      exports.getVisitFn = getVisitFn;
      exports.BREAK = exports.QueryDocumentKeys = void 0;
      var _inspect = _interopRequireDefault(require_inspect());
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      var QueryDocumentKeys = {
        Name: [],
        Document: ["definitions"],
        OperationDefinition: ["name", "variableDefinitions", "directives", "selectionSet"],
        VariableDefinition: ["variable", "type", "defaultValue", "directives"],
        Variable: ["name"],
        SelectionSet: ["selections"],
        Field: ["alias", "name", "arguments", "directives", "selectionSet"],
        Argument: ["name", "value"],
        FragmentSpread: ["name", "directives"],
        InlineFragment: ["typeCondition", "directives", "selectionSet"],
        FragmentDefinition: [
          "name",
          // Note: fragment variable definitions are experimental and may be changed
          // or removed in the future.
          "variableDefinitions",
          "typeCondition",
          "directives",
          "selectionSet"
        ],
        IntValue: [],
        FloatValue: [],
        StringValue: [],
        BooleanValue: [],
        NullValue: [],
        EnumValue: [],
        ListValue: ["values"],
        ObjectValue: ["fields"],
        ObjectField: ["name", "value"],
        Directive: ["name", "arguments"],
        NamedType: ["name"],
        ListType: ["type"],
        NonNullType: ["type"],
        SchemaDefinition: ["directives", "operationTypes"],
        OperationTypeDefinition: ["type"],
        ScalarTypeDefinition: ["description", "name", "directives"],
        ObjectTypeDefinition: ["description", "name", "interfaces", "directives", "fields"],
        FieldDefinition: ["description", "name", "arguments", "type", "directives"],
        InputValueDefinition: ["description", "name", "type", "defaultValue", "directives"],
        InterfaceTypeDefinition: ["description", "name", "directives", "fields"],
        UnionTypeDefinition: ["description", "name", "directives", "types"],
        EnumTypeDefinition: ["description", "name", "directives", "values"],
        EnumValueDefinition: ["description", "name", "directives"],
        InputObjectTypeDefinition: ["description", "name", "directives", "fields"],
        DirectiveDefinition: ["description", "name", "arguments", "locations"],
        SchemaExtension: ["directives", "operationTypes"],
        ScalarTypeExtension: ["name", "directives"],
        ObjectTypeExtension: ["name", "interfaces", "directives", "fields"],
        InterfaceTypeExtension: ["name", "directives", "fields"],
        UnionTypeExtension: ["name", "directives", "types"],
        EnumTypeExtension: ["name", "directives", "values"],
        InputObjectTypeExtension: ["name", "directives", "fields"]
      };
      exports.QueryDocumentKeys = QueryDocumentKeys;
      var BREAK = {};
      exports.BREAK = BREAK;
      function visit(root2, visitor) {
        var visitorKeys = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : QueryDocumentKeys;
        var stack = void 0;
        var inArray = Array.isArray(root2);
        var keys = [root2];
        var index = -1;
        var edits = [];
        var node = void 0;
        var key = void 0;
        var parent = void 0;
        var path = [];
        var ancestors = [];
        var newRoot = root2;
        do {
          index++;
          var isLeaving = index === keys.length;
          var isEdited = isLeaving && edits.length !== 0;
          if (isLeaving) {
            key = ancestors.length === 0 ? void 0 : path[path.length - 1];
            node = parent;
            parent = ancestors.pop();
            if (isEdited) {
              if (inArray) {
                node = node.slice();
              } else {
                var clone = {};
                var _arr = Object.keys(node);
                for (var _i = 0; _i < _arr.length; _i++) {
                  var k = _arr[_i];
                  clone[k] = node[k];
                }
                node = clone;
              }
              var editOffset = 0;
              for (var ii = 0; ii < edits.length; ii++) {
                var editKey = edits[ii][0];
                var editValue = edits[ii][1];
                if (inArray) {
                  editKey -= editOffset;
                }
                if (inArray && editValue === null) {
                  node.splice(editKey, 1);
                  editOffset++;
                } else {
                  node[editKey] = editValue;
                }
              }
            }
            index = stack.index;
            keys = stack.keys;
            edits = stack.edits;
            inArray = stack.inArray;
            stack = stack.prev;
          } else {
            key = parent ? inArray ? index : keys[index] : void 0;
            node = parent ? parent[key] : newRoot;
            if (node === null || node === void 0) {
              continue;
            }
            if (parent) {
              path.push(key);
            }
          }
          var result = void 0;
          if (!Array.isArray(node)) {
            if (!isNode(node)) {
              throw new Error("Invalid AST Node: " + (0, _inspect.default)(node));
            }
            var visitFn = getVisitFn(visitor, node.kind, isLeaving);
            if (visitFn) {
              result = visitFn.call(visitor, node, key, parent, path, ancestors);
              if (result === BREAK) {
                break;
              }
              if (result === false) {
                if (!isLeaving) {
                  path.pop();
                  continue;
                }
              } else if (result !== void 0) {
                edits.push([key, result]);
                if (!isLeaving) {
                  if (isNode(result)) {
                    node = result;
                  } else {
                    path.pop();
                    continue;
                  }
                }
              }
            }
          }
          if (result === void 0 && isEdited) {
            edits.push([key, node]);
          }
          if (isLeaving) {
            path.pop();
          } else {
            stack = {
              inArray,
              index,
              keys,
              edits,
              prev: stack
            };
            inArray = Array.isArray(node);
            keys = inArray ? node : visitorKeys[node.kind] || [];
            index = -1;
            edits = [];
            if (parent) {
              ancestors.push(parent);
            }
            parent = node;
          }
        } while (stack !== void 0);
        if (edits.length !== 0) {
          newRoot = edits[edits.length - 1][1];
        }
        return newRoot;
      }
      function isNode(maybeNode) {
        return Boolean(maybeNode && typeof maybeNode.kind === "string");
      }
      function visitInParallel(visitors) {
        var skipping = new Array(visitors.length);
        return {
          enter: function enter(node) {
            for (var i = 0; i < visitors.length; i++) {
              if (!skipping[i]) {
                var fn = getVisitFn(
                  visitors[i],
                  node.kind,
                  /* isLeaving */
                  false
                );
                if (fn) {
                  var result = fn.apply(visitors[i], arguments);
                  if (result === false) {
                    skipping[i] = node;
                  } else if (result === BREAK) {
                    skipping[i] = BREAK;
                  } else if (result !== void 0) {
                    return result;
                  }
                }
              }
            }
          },
          leave: function leave(node) {
            for (var i = 0; i < visitors.length; i++) {
              if (!skipping[i]) {
                var fn = getVisitFn(
                  visitors[i],
                  node.kind,
                  /* isLeaving */
                  true
                );
                if (fn) {
                  var result = fn.apply(visitors[i], arguments);
                  if (result === BREAK) {
                    skipping[i] = BREAK;
                  } else if (result !== void 0 && result !== false) {
                    return result;
                  }
                }
              } else if (skipping[i] === node) {
                skipping[i] = null;
              }
            }
          }
        };
      }
      function visitWithTypeInfo(typeInfo, visitor) {
        return {
          enter: function enter(node) {
            typeInfo.enter(node);
            var fn = getVisitFn(
              visitor,
              node.kind,
              /* isLeaving */
              false
            );
            if (fn) {
              var result = fn.apply(visitor, arguments);
              if (result !== void 0) {
                typeInfo.leave(node);
                if (isNode(result)) {
                  typeInfo.enter(result);
                }
              }
              return result;
            }
          },
          leave: function leave(node) {
            var fn = getVisitFn(
              visitor,
              node.kind,
              /* isLeaving */
              true
            );
            var result;
            if (fn) {
              result = fn.apply(visitor, arguments);
            }
            typeInfo.leave(node);
            return result;
          }
        };
      }
      function getVisitFn(visitor, kind, isLeaving) {
        var kindVisitor = visitor[kind];
        if (kindVisitor) {
          if (!isLeaving && typeof kindVisitor === "function") {
            return kindVisitor;
          }
          var kindSpecificVisitor = isLeaving ? kindVisitor.leave : kindVisitor.enter;
          if (typeof kindSpecificVisitor === "function") {
            return kindSpecificVisitor;
          }
        } else {
          var specificVisitor = isLeaving ? visitor.leave : visitor.enter;
          if (specificVisitor) {
            if (typeof specificVisitor === "function") {
              return specificVisitor;
            }
            var specificKindVisitor = specificVisitor[kind];
            if (typeof specificKindVisitor === "function") {
              return specificKindVisitor;
            }
          }
        }
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/language/printer.js
  var require_printer = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/language/printer.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.print = print;
      var _visitor = require_visitor();
      function print(ast) {
        return (0, _visitor.visit)(ast, {
          leave: printDocASTReducer
        });
      }
      var printDocASTReducer = {
        Name: function Name(node) {
          return node.value;
        },
        Variable: function Variable(node) {
          return "$" + node.name;
        },
        // Document
        Document: function Document(node) {
          return join(node.definitions, "\n\n") + "\n";
        },
        OperationDefinition: function OperationDefinition(node) {
          var op = node.operation;
          var name = node.name;
          var varDefs = wrap("(", join(node.variableDefinitions, ", "), ")");
          var directives = join(node.directives, " ");
          var selectionSet = node.selectionSet;
          return !name && !directives && !varDefs && op === "query" ? selectionSet : join([op, join([name, varDefs]), directives, selectionSet], " ");
        },
        VariableDefinition: function VariableDefinition(_ref) {
          var variable = _ref.variable, type = _ref.type, defaultValue = _ref.defaultValue, directives = _ref.directives;
          return variable + ": " + type + wrap(" = ", defaultValue) + wrap(" ", join(directives, " "));
        },
        SelectionSet: function SelectionSet(_ref2) {
          var selections = _ref2.selections;
          return block(selections);
        },
        Field: function Field(_ref3) {
          var alias = _ref3.alias, name = _ref3.name, args = _ref3.arguments, directives = _ref3.directives, selectionSet = _ref3.selectionSet;
          return join([wrap("", alias, ": ") + name + wrap("(", join(args, ", "), ")"), join(directives, " "), selectionSet], " ");
        },
        Argument: function Argument(_ref4) {
          var name = _ref4.name, value = _ref4.value;
          return name + ": " + value;
        },
        // Fragments
        FragmentSpread: function FragmentSpread(_ref5) {
          var name = _ref5.name, directives = _ref5.directives;
          return "..." + name + wrap(" ", join(directives, " "));
        },
        InlineFragment: function InlineFragment(_ref6) {
          var typeCondition = _ref6.typeCondition, directives = _ref6.directives, selectionSet = _ref6.selectionSet;
          return join(["...", wrap("on ", typeCondition), join(directives, " "), selectionSet], " ");
        },
        FragmentDefinition: function FragmentDefinition(_ref7) {
          var name = _ref7.name, typeCondition = _ref7.typeCondition, variableDefinitions = _ref7.variableDefinitions, directives = _ref7.directives, selectionSet = _ref7.selectionSet;
          return (
            // Note: fragment variable definitions are experimental and may be changed
            // or removed in the future.
            "fragment ".concat(name).concat(wrap("(", join(variableDefinitions, ", "), ")"), " ") + "on ".concat(typeCondition, " ").concat(wrap("", join(directives, " "), " ")) + selectionSet
          );
        },
        // Value
        IntValue: function IntValue(_ref8) {
          var value = _ref8.value;
          return value;
        },
        FloatValue: function FloatValue(_ref9) {
          var value = _ref9.value;
          return value;
        },
        StringValue: function StringValue(_ref10, key) {
          var value = _ref10.value, isBlockString = _ref10.block;
          return isBlockString ? printBlockString(value, key === "description") : JSON.stringify(value);
        },
        BooleanValue: function BooleanValue(_ref11) {
          var value = _ref11.value;
          return value ? "true" : "false";
        },
        NullValue: function NullValue() {
          return "null";
        },
        EnumValue: function EnumValue(_ref12) {
          var value = _ref12.value;
          return value;
        },
        ListValue: function ListValue(_ref13) {
          var values = _ref13.values;
          return "[" + join(values, ", ") + "]";
        },
        ObjectValue: function ObjectValue(_ref14) {
          var fields = _ref14.fields;
          return "{" + join(fields, ", ") + "}";
        },
        ObjectField: function ObjectField(_ref15) {
          var name = _ref15.name, value = _ref15.value;
          return name + ": " + value;
        },
        // Directive
        Directive: function Directive(_ref16) {
          var name = _ref16.name, args = _ref16.arguments;
          return "@" + name + wrap("(", join(args, ", "), ")");
        },
        // Type
        NamedType: function NamedType(_ref17) {
          var name = _ref17.name;
          return name;
        },
        ListType: function ListType(_ref18) {
          var type = _ref18.type;
          return "[" + type + "]";
        },
        NonNullType: function NonNullType(_ref19) {
          var type = _ref19.type;
          return type + "!";
        },
        // Type System Definitions
        SchemaDefinition: function SchemaDefinition(_ref20) {
          var directives = _ref20.directives, operationTypes = _ref20.operationTypes;
          return join(["schema", join(directives, " "), block(operationTypes)], " ");
        },
        OperationTypeDefinition: function OperationTypeDefinition(_ref21) {
          var operation = _ref21.operation, type = _ref21.type;
          return operation + ": " + type;
        },
        ScalarTypeDefinition: addDescription(function(_ref22) {
          var name = _ref22.name, directives = _ref22.directives;
          return join(["scalar", name, join(directives, " ")], " ");
        }),
        ObjectTypeDefinition: addDescription(function(_ref23) {
          var name = _ref23.name, interfaces = _ref23.interfaces, directives = _ref23.directives, fields = _ref23.fields;
          return join(["type", name, wrap("implements ", join(interfaces, " & ")), join(directives, " "), block(fields)], " ");
        }),
        FieldDefinition: addDescription(function(_ref24) {
          var name = _ref24.name, args = _ref24.arguments, type = _ref24.type, directives = _ref24.directives;
          return name + (hasMultilineItems(args) ? wrap("(\n", indent(join(args, "\n")), "\n)") : wrap("(", join(args, ", "), ")")) + ": " + type + wrap(" ", join(directives, " "));
        }),
        InputValueDefinition: addDescription(function(_ref25) {
          var name = _ref25.name, type = _ref25.type, defaultValue = _ref25.defaultValue, directives = _ref25.directives;
          return join([name + ": " + type, wrap("= ", defaultValue), join(directives, " ")], " ");
        }),
        InterfaceTypeDefinition: addDescription(function(_ref26) {
          var name = _ref26.name, directives = _ref26.directives, fields = _ref26.fields;
          return join(["interface", name, join(directives, " "), block(fields)], " ");
        }),
        UnionTypeDefinition: addDescription(function(_ref27) {
          var name = _ref27.name, directives = _ref27.directives, types = _ref27.types;
          return join(["union", name, join(directives, " "), types && types.length !== 0 ? "= " + join(types, " | ") : ""], " ");
        }),
        EnumTypeDefinition: addDescription(function(_ref28) {
          var name = _ref28.name, directives = _ref28.directives, values = _ref28.values;
          return join(["enum", name, join(directives, " "), block(values)], " ");
        }),
        EnumValueDefinition: addDescription(function(_ref29) {
          var name = _ref29.name, directives = _ref29.directives;
          return join([name, join(directives, " ")], " ");
        }),
        InputObjectTypeDefinition: addDescription(function(_ref30) {
          var name = _ref30.name, directives = _ref30.directives, fields = _ref30.fields;
          return join(["input", name, join(directives, " "), block(fields)], " ");
        }),
        DirectiveDefinition: addDescription(function(_ref31) {
          var name = _ref31.name, args = _ref31.arguments, locations = _ref31.locations;
          return "directive @" + name + (hasMultilineItems(args) ? wrap("(\n", indent(join(args, "\n")), "\n)") : wrap("(", join(args, ", "), ")")) + " on " + join(locations, " | ");
        }),
        SchemaExtension: function SchemaExtension(_ref32) {
          var directives = _ref32.directives, operationTypes = _ref32.operationTypes;
          return join(["extend schema", join(directives, " "), block(operationTypes)], " ");
        },
        ScalarTypeExtension: function ScalarTypeExtension(_ref33) {
          var name = _ref33.name, directives = _ref33.directives;
          return join(["extend scalar", name, join(directives, " ")], " ");
        },
        ObjectTypeExtension: function ObjectTypeExtension(_ref34) {
          var name = _ref34.name, interfaces = _ref34.interfaces, directives = _ref34.directives, fields = _ref34.fields;
          return join(["extend type", name, wrap("implements ", join(interfaces, " & ")), join(directives, " "), block(fields)], " ");
        },
        InterfaceTypeExtension: function InterfaceTypeExtension(_ref35) {
          var name = _ref35.name, directives = _ref35.directives, fields = _ref35.fields;
          return join(["extend interface", name, join(directives, " "), block(fields)], " ");
        },
        UnionTypeExtension: function UnionTypeExtension(_ref36) {
          var name = _ref36.name, directives = _ref36.directives, types = _ref36.types;
          return join(["extend union", name, join(directives, " "), types && types.length !== 0 ? "= " + join(types, " | ") : ""], " ");
        },
        EnumTypeExtension: function EnumTypeExtension(_ref37) {
          var name = _ref37.name, directives = _ref37.directives, values = _ref37.values;
          return join(["extend enum", name, join(directives, " "), block(values)], " ");
        },
        InputObjectTypeExtension: function InputObjectTypeExtension(_ref38) {
          var name = _ref38.name, directives = _ref38.directives, fields = _ref38.fields;
          return join(["extend input", name, join(directives, " "), block(fields)], " ");
        }
      };
      function addDescription(cb) {
        return function(node) {
          return join([node.description, cb(node)], "\n");
        };
      }
      function join(maybeArray, separator) {
        return maybeArray ? maybeArray.filter(function(x) {
          return x;
        }).join(separator || "") : "";
      }
      function block(array) {
        return array && array.length !== 0 ? "{\n" + indent(join(array, "\n")) + "\n}" : "";
      }
      function wrap(start, maybeString, end) {
        return maybeString ? start + maybeString + (end || "") : "";
      }
      function indent(maybeString) {
        return maybeString && "  " + maybeString.replace(/\n/g, "\n  ");
      }
      function isMultiline(string) {
        return string.indexOf("\n") !== -1;
      }
      function hasMultilineItems(maybeArray) {
        return maybeArray && maybeArray.some(isMultiline);
      }
      function printBlockString(value, isDescription) {
        var escaped = value.replace(/"""/g, '\\"""');
        return isMultiline(value) || value[0] !== " " && value[0] !== "	" ? '"""\n'.concat(isDescription ? escaped : indent(escaped), '\n"""') : '"""'.concat(escaped.replace(/"$/, '"\n'), '"""');
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/type/introspection.js
  var require_introspection = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/type/introspection.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.isIntrospectionType = isIntrospectionType;
      exports.introspectionTypes = exports.TypeNameMetaFieldDef = exports.TypeMetaFieldDef = exports.SchemaMetaFieldDef = exports.__TypeKind = exports.TypeKind = exports.__EnumValue = exports.__InputValue = exports.__Field = exports.__Type = exports.__DirectiveLocation = exports.__Directive = exports.__Schema = void 0;
      var _objectValues = _interopRequireDefault(require_objectValues());
      var _isInvalid = _interopRequireDefault(require_isInvalid());
      var _astFromValue = require_astFromValue();
      var _printer = require_printer();
      var _definition = require_definition();
      var _scalars = require_scalars();
      var _directiveLocation = require_directiveLocation();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      var __Schema = new _definition.GraphQLObjectType({
        name: "__Schema",
        description: "A GraphQL Schema defines the capabilities of a GraphQL server. It exposes all available types and directives on the server, as well as the entry points for query, mutation, and subscription operations.",
        fields: function fields() {
          return {
            types: {
              description: "A list of all types supported by this server.",
              type: (0, _definition.GraphQLNonNull)((0, _definition.GraphQLList)((0, _definition.GraphQLNonNull)(__Type))),
              resolve: function resolve(schema2) {
                return (0, _objectValues.default)(schema2.getTypeMap());
              }
            },
            queryType: {
              description: "The type that query operations will be rooted at.",
              type: (0, _definition.GraphQLNonNull)(__Type),
              resolve: function resolve(schema2) {
                return schema2.getQueryType();
              }
            },
            mutationType: {
              description: "If this server supports mutation, the type that mutation operations will be rooted at.",
              type: __Type,
              resolve: function resolve(schema2) {
                return schema2.getMutationType();
              }
            },
            subscriptionType: {
              description: "If this server support subscription, the type that subscription operations will be rooted at.",
              type: __Type,
              resolve: function resolve(schema2) {
                return schema2.getSubscriptionType();
              }
            },
            directives: {
              description: "A list of all directives supported by this server.",
              type: (0, _definition.GraphQLNonNull)((0, _definition.GraphQLList)((0, _definition.GraphQLNonNull)(__Directive))),
              resolve: function resolve(schema2) {
                return schema2.getDirectives();
              }
            }
          };
        }
      });
      exports.__Schema = __Schema;
      var __Directive = new _definition.GraphQLObjectType({
        name: "__Directive",
        description: "A Directive provides a way to describe alternate runtime execution and type validation behavior in a GraphQL document.\n\nIn some cases, you need to provide options to alter GraphQL's execution behavior in ways field arguments will not suffice, such as conditionally including or skipping a field. Directives provide this by describing additional information to the executor.",
        fields: function fields() {
          return {
            name: {
              type: (0, _definition.GraphQLNonNull)(_scalars.GraphQLString),
              resolve: function resolve(obj) {
                return obj.name;
              }
            },
            description: {
              type: _scalars.GraphQLString,
              resolve: function resolve(obj) {
                return obj.description;
              }
            },
            locations: {
              type: (0, _definition.GraphQLNonNull)((0, _definition.GraphQLList)((0, _definition.GraphQLNonNull)(__DirectiveLocation))),
              resolve: function resolve(obj) {
                return obj.locations;
              }
            },
            args: {
              type: (0, _definition.GraphQLNonNull)((0, _definition.GraphQLList)((0, _definition.GraphQLNonNull)(__InputValue))),
              resolve: function resolve(directive) {
                return directive.args || [];
              }
            }
          };
        }
      });
      exports.__Directive = __Directive;
      var __DirectiveLocation = new _definition.GraphQLEnumType({
        name: "__DirectiveLocation",
        description: "A Directive can be adjacent to many parts of the GraphQL language, a __DirectiveLocation describes one such possible adjacencies.",
        values: {
          QUERY: {
            value: _directiveLocation.DirectiveLocation.QUERY,
            description: "Location adjacent to a query operation."
          },
          MUTATION: {
            value: _directiveLocation.DirectiveLocation.MUTATION,
            description: "Location adjacent to a mutation operation."
          },
          SUBSCRIPTION: {
            value: _directiveLocation.DirectiveLocation.SUBSCRIPTION,
            description: "Location adjacent to a subscription operation."
          },
          FIELD: {
            value: _directiveLocation.DirectiveLocation.FIELD,
            description: "Location adjacent to a field."
          },
          FRAGMENT_DEFINITION: {
            value: _directiveLocation.DirectiveLocation.FRAGMENT_DEFINITION,
            description: "Location adjacent to a fragment definition."
          },
          FRAGMENT_SPREAD: {
            value: _directiveLocation.DirectiveLocation.FRAGMENT_SPREAD,
            description: "Location adjacent to a fragment spread."
          },
          INLINE_FRAGMENT: {
            value: _directiveLocation.DirectiveLocation.INLINE_FRAGMENT,
            description: "Location adjacent to an inline fragment."
          },
          VARIABLE_DEFINITION: {
            value: _directiveLocation.DirectiveLocation.VARIABLE_DEFINITION,
            description: "Location adjacent to a variable definition."
          },
          SCHEMA: {
            value: _directiveLocation.DirectiveLocation.SCHEMA,
            description: "Location adjacent to a schema definition."
          },
          SCALAR: {
            value: _directiveLocation.DirectiveLocation.SCALAR,
            description: "Location adjacent to a scalar definition."
          },
          OBJECT: {
            value: _directiveLocation.DirectiveLocation.OBJECT,
            description: "Location adjacent to an object type definition."
          },
          FIELD_DEFINITION: {
            value: _directiveLocation.DirectiveLocation.FIELD_DEFINITION,
            description: "Location adjacent to a field definition."
          },
          ARGUMENT_DEFINITION: {
            value: _directiveLocation.DirectiveLocation.ARGUMENT_DEFINITION,
            description: "Location adjacent to an argument definition."
          },
          INTERFACE: {
            value: _directiveLocation.DirectiveLocation.INTERFACE,
            description: "Location adjacent to an interface definition."
          },
          UNION: {
            value: _directiveLocation.DirectiveLocation.UNION,
            description: "Location adjacent to a union definition."
          },
          ENUM: {
            value: _directiveLocation.DirectiveLocation.ENUM,
            description: "Location adjacent to an enum definition."
          },
          ENUM_VALUE: {
            value: _directiveLocation.DirectiveLocation.ENUM_VALUE,
            description: "Location adjacent to an enum value definition."
          },
          INPUT_OBJECT: {
            value: _directiveLocation.DirectiveLocation.INPUT_OBJECT,
            description: "Location adjacent to an input object type definition."
          },
          INPUT_FIELD_DEFINITION: {
            value: _directiveLocation.DirectiveLocation.INPUT_FIELD_DEFINITION,
            description: "Location adjacent to an input object field definition."
          }
        }
      });
      exports.__DirectiveLocation = __DirectiveLocation;
      var __Type = new _definition.GraphQLObjectType({
        name: "__Type",
        description: "The fundamental unit of any GraphQL Schema is the type. There are many kinds of types in GraphQL as represented by the `__TypeKind` enum.\n\nDepending on the kind of a type, certain fields describe information about that type. Scalar types provide no information beyond a name and description, while Enum types provide their values. Object and Interface types provide the fields they describe. Abstract types, Union and Interface, provide the Object types possible at runtime. List and NonNull types compose other types.",
        fields: function fields() {
          return {
            kind: {
              type: (0, _definition.GraphQLNonNull)(__TypeKind),
              resolve: function resolve(type) {
                if ((0, _definition.isScalarType)(type)) {
                  return TypeKind.SCALAR;
                } else if ((0, _definition.isObjectType)(type)) {
                  return TypeKind.OBJECT;
                } else if ((0, _definition.isInterfaceType)(type)) {
                  return TypeKind.INTERFACE;
                } else if ((0, _definition.isUnionType)(type)) {
                  return TypeKind.UNION;
                } else if ((0, _definition.isEnumType)(type)) {
                  return TypeKind.ENUM;
                } else if ((0, _definition.isInputObjectType)(type)) {
                  return TypeKind.INPUT_OBJECT;
                } else if ((0, _definition.isListType)(type)) {
                  return TypeKind.LIST;
                } else if ((0, _definition.isNonNullType)(type)) {
                  return TypeKind.NON_NULL;
                }
                throw new Error("Unknown kind of type: " + type);
              }
            },
            name: {
              type: _scalars.GraphQLString,
              resolve: function resolve(obj) {
                return obj.name;
              }
            },
            description: {
              type: _scalars.GraphQLString,
              resolve: function resolve(obj) {
                return obj.description;
              }
            },
            fields: {
              type: (0, _definition.GraphQLList)((0, _definition.GraphQLNonNull)(__Field)),
              args: {
                includeDeprecated: {
                  type: _scalars.GraphQLBoolean,
                  defaultValue: false
                }
              },
              resolve: function resolve(type, _ref) {
                var includeDeprecated = _ref.includeDeprecated;
                if ((0, _definition.isObjectType)(type) || (0, _definition.isInterfaceType)(type)) {
                  var fields2 = (0, _objectValues.default)(type.getFields());
                  if (!includeDeprecated) {
                    fields2 = fields2.filter(function(field) {
                      return !field.deprecationReason;
                    });
                  }
                  return fields2;
                }
                return null;
              }
            },
            interfaces: {
              type: (0, _definition.GraphQLList)((0, _definition.GraphQLNonNull)(__Type)),
              resolve: function resolve(type) {
                if ((0, _definition.isObjectType)(type)) {
                  return type.getInterfaces();
                }
              }
            },
            possibleTypes: {
              type: (0, _definition.GraphQLList)((0, _definition.GraphQLNonNull)(__Type)),
              resolve: function resolve(type, args, context, _ref2) {
                var schema2 = _ref2.schema;
                if ((0, _definition.isAbstractType)(type)) {
                  return schema2.getPossibleTypes(type);
                }
              }
            },
            enumValues: {
              type: (0, _definition.GraphQLList)((0, _definition.GraphQLNonNull)(__EnumValue)),
              args: {
                includeDeprecated: {
                  type: _scalars.GraphQLBoolean,
                  defaultValue: false
                }
              },
              resolve: function resolve(type, _ref3) {
                var includeDeprecated = _ref3.includeDeprecated;
                if ((0, _definition.isEnumType)(type)) {
                  var values = type.getValues();
                  if (!includeDeprecated) {
                    values = values.filter(function(value) {
                      return !value.deprecationReason;
                    });
                  }
                  return values;
                }
              }
            },
            inputFields: {
              type: (0, _definition.GraphQLList)((0, _definition.GraphQLNonNull)(__InputValue)),
              resolve: function resolve(type) {
                if ((0, _definition.isInputObjectType)(type)) {
                  return (0, _objectValues.default)(type.getFields());
                }
              }
            },
            ofType: {
              type: __Type,
              resolve: function resolve(obj) {
                return obj.ofType;
              }
            }
          };
        }
      });
      exports.__Type = __Type;
      var __Field = new _definition.GraphQLObjectType({
        name: "__Field",
        description: "Object and Interface types are described by a list of Fields, each of which has a name, potentially a list of arguments, and a return type.",
        fields: function fields() {
          return {
            name: {
              type: (0, _definition.GraphQLNonNull)(_scalars.GraphQLString),
              resolve: function resolve(obj) {
                return obj.name;
              }
            },
            description: {
              type: _scalars.GraphQLString,
              resolve: function resolve(obj) {
                return obj.description;
              }
            },
            args: {
              type: (0, _definition.GraphQLNonNull)((0, _definition.GraphQLList)((0, _definition.GraphQLNonNull)(__InputValue))),
              resolve: function resolve(field) {
                return field.args || [];
              }
            },
            type: {
              type: (0, _definition.GraphQLNonNull)(__Type),
              resolve: function resolve(obj) {
                return obj.type;
              }
            },
            isDeprecated: {
              type: (0, _definition.GraphQLNonNull)(_scalars.GraphQLBoolean),
              resolve: function resolve(obj) {
                return obj.isDeprecated;
              }
            },
            deprecationReason: {
              type: _scalars.GraphQLString,
              resolve: function resolve(obj) {
                return obj.deprecationReason;
              }
            }
          };
        }
      });
      exports.__Field = __Field;
      var __InputValue = new _definition.GraphQLObjectType({
        name: "__InputValue",
        description: "Arguments provided to Fields or Directives and the input fields of an InputObject are represented as Input Values which describe their type and optionally a default value.",
        fields: function fields() {
          return {
            name: {
              type: (0, _definition.GraphQLNonNull)(_scalars.GraphQLString),
              resolve: function resolve(obj) {
                return obj.name;
              }
            },
            description: {
              type: _scalars.GraphQLString,
              resolve: function resolve(obj) {
                return obj.description;
              }
            },
            type: {
              type: (0, _definition.GraphQLNonNull)(__Type),
              resolve: function resolve(obj) {
                return obj.type;
              }
            },
            defaultValue: {
              type: _scalars.GraphQLString,
              description: "A GraphQL-formatted string representing the default value for this input value.",
              resolve: function resolve(inputVal) {
                return (0, _isInvalid.default)(inputVal.defaultValue) ? null : (0, _printer.print)((0, _astFromValue.astFromValue)(inputVal.defaultValue, inputVal.type));
              }
            }
          };
        }
      });
      exports.__InputValue = __InputValue;
      var __EnumValue = new _definition.GraphQLObjectType({
        name: "__EnumValue",
        description: "One possible value for a given Enum. Enum values are unique values, not a placeholder for a string or numeric value. However an Enum value is returned in a JSON response as a string.",
        fields: function fields() {
          return {
            name: {
              type: (0, _definition.GraphQLNonNull)(_scalars.GraphQLString),
              resolve: function resolve(obj) {
                return obj.name;
              }
            },
            description: {
              type: _scalars.GraphQLString,
              resolve: function resolve(obj) {
                return obj.description;
              }
            },
            isDeprecated: {
              type: (0, _definition.GraphQLNonNull)(_scalars.GraphQLBoolean),
              resolve: function resolve(obj) {
                return obj.isDeprecated;
              }
            },
            deprecationReason: {
              type: _scalars.GraphQLString,
              resolve: function resolve(obj) {
                return obj.deprecationReason;
              }
            }
          };
        }
      });
      exports.__EnumValue = __EnumValue;
      var TypeKind = {
        SCALAR: "SCALAR",
        OBJECT: "OBJECT",
        INTERFACE: "INTERFACE",
        UNION: "UNION",
        ENUM: "ENUM",
        INPUT_OBJECT: "INPUT_OBJECT",
        LIST: "LIST",
        NON_NULL: "NON_NULL"
      };
      exports.TypeKind = TypeKind;
      var __TypeKind = new _definition.GraphQLEnumType({
        name: "__TypeKind",
        description: "An enum describing what kind of type a given `__Type` is.",
        values: {
          SCALAR: {
            value: TypeKind.SCALAR,
            description: "Indicates this type is a scalar."
          },
          OBJECT: {
            value: TypeKind.OBJECT,
            description: "Indicates this type is an object. `fields` and `interfaces` are valid fields."
          },
          INTERFACE: {
            value: TypeKind.INTERFACE,
            description: "Indicates this type is an interface. `fields` and `possibleTypes` are valid fields."
          },
          UNION: {
            value: TypeKind.UNION,
            description: "Indicates this type is a union. `possibleTypes` is a valid field."
          },
          ENUM: {
            value: TypeKind.ENUM,
            description: "Indicates this type is an enum. `enumValues` is a valid field."
          },
          INPUT_OBJECT: {
            value: TypeKind.INPUT_OBJECT,
            description: "Indicates this type is an input object. `inputFields` is a valid field."
          },
          LIST: {
            value: TypeKind.LIST,
            description: "Indicates this type is a list. `ofType` is a valid field."
          },
          NON_NULL: {
            value: TypeKind.NON_NULL,
            description: "Indicates this type is a non-null. `ofType` is a valid field."
          }
        }
      });
      exports.__TypeKind = __TypeKind;
      var SchemaMetaFieldDef = {
        name: "__schema",
        type: (0, _definition.GraphQLNonNull)(__Schema),
        description: "Access the current type schema of this server.",
        args: [],
        resolve: function resolve(source, args, context, _ref4) {
          var schema2 = _ref4.schema;
          return schema2;
        }
      };
      exports.SchemaMetaFieldDef = SchemaMetaFieldDef;
      var TypeMetaFieldDef = {
        name: "__type",
        type: __Type,
        description: "Request the type information of a single type.",
        args: [{
          name: "name",
          type: (0, _definition.GraphQLNonNull)(_scalars.GraphQLString)
        }],
        resolve: function resolve(source, _ref5, context, _ref6) {
          var name = _ref5.name;
          var schema2 = _ref6.schema;
          return schema2.getType(name);
        }
      };
      exports.TypeMetaFieldDef = TypeMetaFieldDef;
      var TypeNameMetaFieldDef = {
        name: "__typename",
        type: (0, _definition.GraphQLNonNull)(_scalars.GraphQLString),
        description: "The name of the current Object type at runtime.",
        args: [],
        resolve: function resolve(source, args, context, _ref7) {
          var parentType = _ref7.parentType;
          return parentType.name;
        }
      };
      exports.TypeNameMetaFieldDef = TypeNameMetaFieldDef;
      var introspectionTypes = [__Schema, __Directive, __DirectiveLocation, __Type, __Field, __InputValue, __EnumValue, __TypeKind];
      exports.introspectionTypes = introspectionTypes;
      function isIntrospectionType(type) {
        return (0, _definition.isNamedType)(type) && // Would prefer to use introspectionTypes.some(), however %checks needs
        // a simple expression.
        (type.name === __Schema.name || type.name === __Directive.name || type.name === __DirectiveLocation.name || type.name === __Type.name || type.name === __Field.name || type.name === __InputValue.name || type.name === __EnumValue.name || type.name === __TypeKind.name);
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/type/schema.js
  var require_schema = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/type/schema.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.isSchema = isSchema;
      exports.assertSchema = assertSchema;
      exports.GraphQLSchema = void 0;
      var _find = _interopRequireDefault(require_find());
      var _objectValues = _interopRequireDefault(require_objectValues());
      var _definition = require_definition();
      var _directives = require_directives();
      var _inspect = _interopRequireDefault(require_inspect());
      var _introspection = require_introspection();
      var _defineToStringTag = _interopRequireDefault(require_defineToStringTag());
      var _instanceOf = _interopRequireDefault(require_instanceOf());
      var _invariant = _interopRequireDefault(require_invariant());
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function _typeof(obj) {
        if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
          _typeof = function _typeof2(obj2) {
            return typeof obj2;
          };
        } else {
          _typeof = function _typeof2(obj2) {
            return obj2 && typeof Symbol === "function" && obj2.constructor === Symbol && obj2 !== Symbol.prototype ? "symbol" : typeof obj2;
          };
        }
        return _typeof(obj);
      }
      function isSchema(schema2) {
        return (0, _instanceOf.default)(schema2, GraphQLSchema);
      }
      function assertSchema(schema2) {
        !isSchema(schema2) ? (0, _invariant.default)(0, "Expected ".concat((0, _inspect.default)(schema2), " to be a GraphQL schema.")) : void 0;
        return schema2;
      }
      var GraphQLSchema = /* @__PURE__ */ function() {
        function GraphQLSchema2(config) {
          if (config && config.assumeValid) {
            this.__validationErrors = [];
          } else {
            this.__validationErrors = void 0;
            !(_typeof(config) === "object") ? (0, _invariant.default)(0, "Must provide configuration object.") : void 0;
            !(!config.types || Array.isArray(config.types)) ? (0, _invariant.default)(0, '"types" must be Array if provided but got: '.concat((0, _inspect.default)(config.types), ".")) : void 0;
            !(!config.directives || Array.isArray(config.directives)) ? (0, _invariant.default)(0, '"directives" must be Array if provided but got: ' + "".concat((0, _inspect.default)(config.directives), ".")) : void 0;
            !(!config.allowedLegacyNames || Array.isArray(config.allowedLegacyNames)) ? (0, _invariant.default)(0, '"allowedLegacyNames" must be Array if provided but got: ' + "".concat((0, _inspect.default)(config.allowedLegacyNames), ".")) : void 0;
          }
          this.__allowedLegacyNames = config.allowedLegacyNames || [];
          this._queryType = config.query;
          this._mutationType = config.mutation;
          this._subscriptionType = config.subscription;
          this._directives = config.directives || _directives.specifiedDirectives;
          this.astNode = config.astNode;
          this.extensionASTNodes = config.extensionASTNodes;
          var initialTypes = [this.getQueryType(), this.getMutationType(), this.getSubscriptionType(), _introspection.__Schema];
          var types = config.types;
          if (types) {
            initialTypes = initialTypes.concat(types);
          }
          var typeMap = /* @__PURE__ */ Object.create(null);
          typeMap = initialTypes.reduce(typeMapReducer, typeMap);
          typeMap = this._directives.reduce(typeMapDirectiveReducer, typeMap);
          this._typeMap = typeMap;
          this._possibleTypeMap = /* @__PURE__ */ Object.create(null);
          this._implementations = /* @__PURE__ */ Object.create(null);
          var _iteratorNormalCompletion = true;
          var _didIteratorError = false;
          var _iteratorError = void 0;
          try {
            for (var _iterator = (0, _objectValues.default)(this._typeMap)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
              var type = _step.value;
              if ((0, _definition.isObjectType)(type)) {
                var _iteratorNormalCompletion2 = true;
                var _didIteratorError2 = false;
                var _iteratorError2 = void 0;
                try {
                  for (var _iterator2 = type.getInterfaces()[Symbol.iterator](), _step2; !(_iteratorNormalCompletion2 = (_step2 = _iterator2.next()).done); _iteratorNormalCompletion2 = true) {
                    var iface = _step2.value;
                    if ((0, _definition.isInterfaceType)(iface)) {
                      var impls = this._implementations[iface.name];
                      if (impls) {
                        impls.push(type);
                      } else {
                        this._implementations[iface.name] = [type];
                      }
                    }
                  }
                } catch (err) {
                  _didIteratorError2 = true;
                  _iteratorError2 = err;
                } finally {
                  try {
                    if (!_iteratorNormalCompletion2 && _iterator2.return != null) {
                      _iterator2.return();
                    }
                  } finally {
                    if (_didIteratorError2) {
                      throw _iteratorError2;
                    }
                  }
                }
              } else if ((0, _definition.isAbstractType)(type) && !this._implementations[type.name]) {
                this._implementations[type.name] = [];
              }
            }
          } catch (err) {
            _didIteratorError = true;
            _iteratorError = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
              }
            } finally {
              if (_didIteratorError) {
                throw _iteratorError;
              }
            }
          }
        }
        var _proto = GraphQLSchema2.prototype;
        _proto.getQueryType = function getQueryType() {
          return this._queryType;
        };
        _proto.getMutationType = function getMutationType() {
          return this._mutationType;
        };
        _proto.getSubscriptionType = function getSubscriptionType() {
          return this._subscriptionType;
        };
        _proto.getTypeMap = function getTypeMap() {
          return this._typeMap;
        };
        _proto.getType = function getType(name) {
          return this.getTypeMap()[name];
        };
        _proto.getPossibleTypes = function getPossibleTypes(abstractType) {
          if ((0, _definition.isUnionType)(abstractType)) {
            return abstractType.getTypes();
          }
          return this._implementations[abstractType.name];
        };
        _proto.isPossibleType = function isPossibleType(abstractType, possibleType) {
          var possibleTypeMap = this._possibleTypeMap;
          if (!possibleTypeMap[abstractType.name]) {
            var possibleTypes = this.getPossibleTypes(abstractType);
            possibleTypeMap[abstractType.name] = possibleTypes.reduce(function(map, type) {
              return map[type.name] = true, map;
            }, /* @__PURE__ */ Object.create(null));
          }
          return Boolean(possibleTypeMap[abstractType.name][possibleType.name]);
        };
        _proto.getDirectives = function getDirectives() {
          return this._directives;
        };
        _proto.getDirective = function getDirective(name) {
          return (0, _find.default)(this.getDirectives(), function(directive) {
            return directive.name === name;
          });
        };
        return GraphQLSchema2;
      }();
      exports.GraphQLSchema = GraphQLSchema;
      (0, _defineToStringTag.default)(GraphQLSchema);
      function typeMapReducer(map, type) {
        if (!type) {
          return map;
        }
        if ((0, _definition.isWrappingType)(type)) {
          return typeMapReducer(map, type.ofType);
        }
        if (map[type.name]) {
          !(map[type.name] === type) ? (0, _invariant.default)(0, "Schema must contain unique named types but contains multiple " + 'types named "'.concat(type.name, '".')) : void 0;
          return map;
        }
        map[type.name] = type;
        var reducedMap = map;
        if ((0, _definition.isUnionType)(type)) {
          reducedMap = type.getTypes().reduce(typeMapReducer, reducedMap);
        }
        if ((0, _definition.isObjectType)(type)) {
          reducedMap = type.getInterfaces().reduce(typeMapReducer, reducedMap);
        }
        if ((0, _definition.isObjectType)(type) || (0, _definition.isInterfaceType)(type)) {
          var _iteratorNormalCompletion3 = true;
          var _didIteratorError3 = false;
          var _iteratorError3 = void 0;
          try {
            for (var _iterator3 = (0, _objectValues.default)(type.getFields())[Symbol.iterator](), _step3; !(_iteratorNormalCompletion3 = (_step3 = _iterator3.next()).done); _iteratorNormalCompletion3 = true) {
              var field = _step3.value;
              if (field.args) {
                var fieldArgTypes = field.args.map(function(arg) {
                  return arg.type;
                });
                reducedMap = fieldArgTypes.reduce(typeMapReducer, reducedMap);
              }
              reducedMap = typeMapReducer(reducedMap, field.type);
            }
          } catch (err) {
            _didIteratorError3 = true;
            _iteratorError3 = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion3 && _iterator3.return != null) {
                _iterator3.return();
              }
            } finally {
              if (_didIteratorError3) {
                throw _iteratorError3;
              }
            }
          }
        }
        if ((0, _definition.isInputObjectType)(type)) {
          var _iteratorNormalCompletion4 = true;
          var _didIteratorError4 = false;
          var _iteratorError4 = void 0;
          try {
            for (var _iterator4 = (0, _objectValues.default)(type.getFields())[Symbol.iterator](), _step4; !(_iteratorNormalCompletion4 = (_step4 = _iterator4.next()).done); _iteratorNormalCompletion4 = true) {
              var _field = _step4.value;
              reducedMap = typeMapReducer(reducedMap, _field.type);
            }
          } catch (err) {
            _didIteratorError4 = true;
            _iteratorError4 = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion4 && _iterator4.return != null) {
                _iterator4.return();
              }
            } finally {
              if (_didIteratorError4) {
                throw _iteratorError4;
              }
            }
          }
        }
        return reducedMap;
      }
      function typeMapDirectiveReducer(map, directive) {
        if (!(0, _directives.isDirective)(directive)) {
          return map;
        }
        return directive.args.reduce(function(_map, arg) {
          return typeMapReducer(_map, arg.type);
        }, map);
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/language/location.js
  var require_location = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/language/location.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.getLocation = getLocation;
      function getLocation(source, position) {
        var lineRegexp = /\r\n|[\n\r]/g;
        var line = 1;
        var column = position + 1;
        var match;
        while ((match = lineRegexp.exec(source.body)) && match.index < position) {
          line += 1;
          column = position + 1 - (match.index + match[0].length);
        }
        return {
          line,
          column
        };
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/error/printError.js
  var require_printError = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/error/printError.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.printError = printError;
      var _location = require_location();
      function printError(error) {
        var printedLocations = [];
        if (error.nodes) {
          var _iteratorNormalCompletion = true;
          var _didIteratorError = false;
          var _iteratorError = void 0;
          try {
            for (var _iterator = error.nodes[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
              var node = _step.value;
              if (node.loc) {
                printedLocations.push(highlightSourceAtLocation(node.loc.source, (0, _location.getLocation)(node.loc.source, node.loc.start)));
              }
            }
          } catch (err) {
            _didIteratorError = true;
            _iteratorError = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
              }
            } finally {
              if (_didIteratorError) {
                throw _iteratorError;
              }
            }
          }
        } else if (error.source && error.locations) {
          var source = error.source;
          var _iteratorNormalCompletion2 = true;
          var _didIteratorError2 = false;
          var _iteratorError2 = void 0;
          try {
            for (var _iterator2 = error.locations[Symbol.iterator](), _step2; !(_iteratorNormalCompletion2 = (_step2 = _iterator2.next()).done); _iteratorNormalCompletion2 = true) {
              var location = _step2.value;
              printedLocations.push(highlightSourceAtLocation(source, location));
            }
          } catch (err) {
            _didIteratorError2 = true;
            _iteratorError2 = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion2 && _iterator2.return != null) {
                _iterator2.return();
              }
            } finally {
              if (_didIteratorError2) {
                throw _iteratorError2;
              }
            }
          }
        }
        return printedLocations.length === 0 ? error.message : [error.message].concat(printedLocations).join("\n\n") + "\n";
      }
      function highlightSourceAtLocation(source, location) {
        var firstLineColumnOffset = source.locationOffset.column - 1;
        var body = whitespace(firstLineColumnOffset) + source.body;
        var lineIndex = location.line - 1;
        var lineOffset = source.locationOffset.line - 1;
        var lineNum = location.line + lineOffset;
        var columnOffset = location.line === 1 ? firstLineColumnOffset : 0;
        var columnNum = location.column + columnOffset;
        var lines = body.split(/\r\n|[\n\r]/g);
        return "".concat(source.name, " (").concat(lineNum, ":").concat(columnNum, ")\n") + printPrefixedLines([
          // Lines specified like this: ["prefix", "string"],
          ["".concat(lineNum - 1, ": "), lines[lineIndex - 1]],
          ["".concat(lineNum, ": "), lines[lineIndex]],
          ["", whitespace(columnNum - 1) + "^"],
          ["".concat(lineNum + 1, ": "), lines[lineIndex + 1]]
        ]);
      }
      function printPrefixedLines(lines) {
        var existingLines = lines.filter(function(_ref) {
          var _ = _ref[0], line = _ref[1];
          return line !== void 0;
        });
        var padLen = 0;
        var _iteratorNormalCompletion3 = true;
        var _didIteratorError3 = false;
        var _iteratorError3 = void 0;
        try {
          for (var _iterator3 = existingLines[Symbol.iterator](), _step3; !(_iteratorNormalCompletion3 = (_step3 = _iterator3.next()).done); _iteratorNormalCompletion3 = true) {
            var _ref4 = _step3.value;
            var prefix = _ref4[0];
            padLen = Math.max(padLen, prefix.length);
          }
        } catch (err) {
          _didIteratorError3 = true;
          _iteratorError3 = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion3 && _iterator3.return != null) {
              _iterator3.return();
            }
          } finally {
            if (_didIteratorError3) {
              throw _iteratorError3;
            }
          }
        }
        return existingLines.map(function(_ref3) {
          var prefix2 = _ref3[0], line = _ref3[1];
          return lpad(padLen, prefix2) + line;
        }).join("\n");
      }
      function whitespace(len) {
        return Array(len + 1).join(" ");
      }
      function lpad(len, str) {
        return whitespace(len - str.length) + str;
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/error/GraphQLError.js
  var require_GraphQLError = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/error/GraphQLError.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.GraphQLError = GraphQLError;
      var _printError = require_printError();
      var _location = require_location();
      function GraphQLError(message, nodes, source, positions, path, originalError, extensions) {
        var _nodes = Array.isArray(nodes) ? nodes.length !== 0 ? nodes : void 0 : nodes ? [nodes] : void 0;
        var _source = source;
        if (!_source && _nodes) {
          var node = _nodes[0];
          _source = node && node.loc && node.loc.source;
        }
        var _positions = positions;
        if (!_positions && _nodes) {
          _positions = _nodes.reduce(function(list, node2) {
            if (node2.loc) {
              list.push(node2.loc.start);
            }
            return list;
          }, []);
        }
        if (_positions && _positions.length === 0) {
          _positions = void 0;
        }
        var _locations;
        if (positions && source) {
          _locations = positions.map(function(pos) {
            return (0, _location.getLocation)(source, pos);
          });
        } else if (_nodes) {
          _locations = _nodes.reduce(function(list, node2) {
            if (node2.loc) {
              list.push((0, _location.getLocation)(node2.loc.source, node2.loc.start));
            }
            return list;
          }, []);
        }
        var _extensions = extensions || originalError && originalError.extensions;
        Object.defineProperties(this, {
          message: {
            value: message,
            // By being enumerable, JSON.stringify will include `message` in the
            // resulting output. This ensures that the simplest possible GraphQL
            // service adheres to the spec.
            enumerable: true,
            writable: true
          },
          locations: {
            // Coercing falsey values to undefined ensures they will not be included
            // in JSON.stringify() when not provided.
            value: _locations || void 0,
            // By being enumerable, JSON.stringify will include `locations` in the
            // resulting output. This ensures that the simplest possible GraphQL
            // service adheres to the spec.
            enumerable: Boolean(_locations)
          },
          path: {
            // Coercing falsey values to undefined ensures they will not be included
            // in JSON.stringify() when not provided.
            value: path || void 0,
            // By being enumerable, JSON.stringify will include `path` in the
            // resulting output. This ensures that the simplest possible GraphQL
            // service adheres to the spec.
            enumerable: Boolean(path)
          },
          nodes: {
            value: _nodes || void 0
          },
          source: {
            value: _source || void 0
          },
          positions: {
            value: _positions || void 0
          },
          originalError: {
            value: originalError
          },
          extensions: {
            // Coercing falsey values to undefined ensures they will not be included
            // in JSON.stringify() when not provided.
            value: _extensions || void 0,
            // By being enumerable, JSON.stringify will include `path` in the
            // resulting output. This ensures that the simplest possible GraphQL
            // service adheres to the spec.
            enumerable: Boolean(_extensions)
          }
        });
        if (originalError && originalError.stack) {
          Object.defineProperty(this, "stack", {
            value: originalError.stack,
            writable: true,
            configurable: true
          });
        } else if (Error.captureStackTrace) {
          Error.captureStackTrace(this, GraphQLError);
        } else {
          Object.defineProperty(this, "stack", {
            value: Error().stack,
            writable: true,
            configurable: true
          });
        }
      }
      GraphQLError.prototype = Object.create(Error.prototype, {
        constructor: {
          value: GraphQLError
        },
        name: {
          value: "GraphQLError"
        },
        toString: {
          value: function toString() {
            return (0, _printError.printError)(this);
          }
        }
      });
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/assertValidName.js
  var require_assertValidName = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/assertValidName.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.assertValidName = assertValidName;
      exports.isValidNameError = isValidNameError;
      var _GraphQLError = require_GraphQLError();
      var _invariant = _interopRequireDefault(require_invariant());
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      var NAME_RX = /^[_a-zA-Z][_a-zA-Z0-9]*$/;
      function assertValidName(name) {
        var error = isValidNameError(name);
        if (error) {
          throw error;
        }
        return name;
      }
      function isValidNameError(name, node) {
        !(typeof name === "string") ? (0, _invariant.default)(0, "Expected string") : void 0;
        if (name.length > 1 && name[0] === "_" && name[1] === "_") {
          return new _GraphQLError.GraphQLError('Name "'.concat(name, '" must not begin with "__", which is reserved by ') + "GraphQL introspection.", node);
        }
        if (!NAME_RX.test(name)) {
          return new _GraphQLError.GraphQLError('Names must match /^[_a-zA-Z][_a-zA-Z0-9]*$/ but "'.concat(name, '" does not.'), node);
        }
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/typeComparators.js
  var require_typeComparators = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/typeComparators.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.isEqualType = isEqualType;
      exports.isTypeSubTypeOf = isTypeSubTypeOf;
      exports.doTypesOverlap = doTypesOverlap;
      var _definition = require_definition();
      function isEqualType(typeA, typeB) {
        if (typeA === typeB) {
          return true;
        }
        if ((0, _definition.isNonNullType)(typeA) && (0, _definition.isNonNullType)(typeB)) {
          return isEqualType(typeA.ofType, typeB.ofType);
        }
        if ((0, _definition.isListType)(typeA) && (0, _definition.isListType)(typeB)) {
          return isEqualType(typeA.ofType, typeB.ofType);
        }
        return false;
      }
      function isTypeSubTypeOf(schema2, maybeSubType, superType) {
        if (maybeSubType === superType) {
          return true;
        }
        if ((0, _definition.isNonNullType)(superType)) {
          if ((0, _definition.isNonNullType)(maybeSubType)) {
            return isTypeSubTypeOf(schema2, maybeSubType.ofType, superType.ofType);
          }
          return false;
        }
        if ((0, _definition.isNonNullType)(maybeSubType)) {
          return isTypeSubTypeOf(schema2, maybeSubType.ofType, superType);
        }
        if ((0, _definition.isListType)(superType)) {
          if ((0, _definition.isListType)(maybeSubType)) {
            return isTypeSubTypeOf(schema2, maybeSubType.ofType, superType.ofType);
          }
          return false;
        }
        if ((0, _definition.isListType)(maybeSubType)) {
          return false;
        }
        if ((0, _definition.isAbstractType)(superType) && (0, _definition.isObjectType)(maybeSubType) && schema2.isPossibleType(superType, maybeSubType)) {
          return true;
        }
        return false;
      }
      function doTypesOverlap(schema2, typeA, typeB) {
        if (typeA === typeB) {
          return true;
        }
        if ((0, _definition.isAbstractType)(typeA)) {
          if ((0, _definition.isAbstractType)(typeB)) {
            return schema2.getPossibleTypes(typeA).some(function(type) {
              return schema2.isPossibleType(typeB, type);
            });
          }
          return schema2.isPossibleType(typeA, typeB);
        }
        if ((0, _definition.isAbstractType)(typeB)) {
          return schema2.isPossibleType(typeB, typeA);
        }
        return false;
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/type/validate.js
  var require_validate = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/type/validate.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.validateSchema = validateSchema;
      exports.assertValidSchema = assertValidSchema;
      var _find = _interopRequireDefault(require_find());
      var _objectValues = _interopRequireDefault(require_objectValues());
      var _objectEntries = _interopRequireDefault(require_objectEntries());
      var _definition = require_definition();
      var _directives = require_directives();
      var _introspection = require_introspection();
      var _schema = require_schema();
      var _inspect = _interopRequireDefault(require_inspect());
      var _GraphQLError = require_GraphQLError();
      var _assertValidName = require_assertValidName();
      var _typeComparators = require_typeComparators();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function validateSchema(schema2) {
        (0, _schema.assertSchema)(schema2);
        if (schema2.__validationErrors) {
          return schema2.__validationErrors;
        }
        var context = new SchemaValidationContext(schema2);
        validateRootTypes(context);
        validateDirectives(context);
        validateTypes(context);
        var errors = context.getErrors();
        schema2.__validationErrors = errors;
        return errors;
      }
      function assertValidSchema(schema2) {
        var errors = validateSchema(schema2);
        if (errors.length !== 0) {
          throw new Error(errors.map(function(error) {
            return error.message;
          }).join("\n\n"));
        }
      }
      var SchemaValidationContext = /* @__PURE__ */ function() {
        function SchemaValidationContext2(schema2) {
          this._errors = [];
          this.schema = schema2;
        }
        var _proto = SchemaValidationContext2.prototype;
        _proto.reportError = function reportError(message, nodes) {
          var _nodes = (Array.isArray(nodes) ? nodes : [nodes]).filter(Boolean);
          this.addError(new _GraphQLError.GraphQLError(message, _nodes));
        };
        _proto.addError = function addError(error) {
          this._errors.push(error);
        };
        _proto.getErrors = function getErrors() {
          return this._errors;
        };
        return SchemaValidationContext2;
      }();
      function validateRootTypes(context) {
        var schema2 = context.schema;
        var queryType = schema2.getQueryType();
        if (!queryType) {
          context.reportError("Query root type must be provided.", schema2.astNode);
        } else if (!(0, _definition.isObjectType)(queryType)) {
          context.reportError("Query root type must be Object type, it cannot be ".concat((0, _inspect.default)(queryType), "."), getOperationTypeNode(schema2, queryType, "query"));
        }
        var mutationType = schema2.getMutationType();
        if (mutationType && !(0, _definition.isObjectType)(mutationType)) {
          context.reportError("Mutation root type must be Object type if provided, it cannot be " + "".concat((0, _inspect.default)(mutationType), "."), getOperationTypeNode(schema2, mutationType, "mutation"));
        }
        var subscriptionType = schema2.getSubscriptionType();
        if (subscriptionType && !(0, _definition.isObjectType)(subscriptionType)) {
          context.reportError("Subscription root type must be Object type if provided, it cannot be " + "".concat((0, _inspect.default)(subscriptionType), "."), getOperationTypeNode(schema2, subscriptionType, "subscription"));
        }
      }
      function getOperationTypeNode(schema2, type, operation) {
        var operationNodes = getAllSubNodes(schema2, function(node2) {
          return node2.operationTypes;
        });
        var _iteratorNormalCompletion = true;
        var _didIteratorError = false;
        var _iteratorError = void 0;
        try {
          for (var _iterator = operationNodes[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
            var node = _step.value;
            if (node.operation === operation) {
              return node.type;
            }
          }
        } catch (err) {
          _didIteratorError = true;
          _iteratorError = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
              _iterator.return();
            }
          } finally {
            if (_didIteratorError) {
              throw _iteratorError;
            }
          }
        }
        return type.astNode;
      }
      function validateDirectives(context) {
        var _iteratorNormalCompletion2 = true;
        var _didIteratorError2 = false;
        var _iteratorError2 = void 0;
        try {
          for (var _iterator2 = context.schema.getDirectives()[Symbol.iterator](), _step2; !(_iteratorNormalCompletion2 = (_step2 = _iterator2.next()).done); _iteratorNormalCompletion2 = true) {
            var directive = _step2.value;
            if (!(0, _directives.isDirective)(directive)) {
              context.reportError("Expected directive but got: ".concat((0, _inspect.default)(directive), "."), directive && directive.astNode);
              continue;
            }
            validateName(context, directive);
            var argNames = /* @__PURE__ */ Object.create(null);
            var _iteratorNormalCompletion3 = true;
            var _didIteratorError3 = false;
            var _iteratorError3 = void 0;
            try {
              for (var _iterator3 = directive.args[Symbol.iterator](), _step3; !(_iteratorNormalCompletion3 = (_step3 = _iterator3.next()).done); _iteratorNormalCompletion3 = true) {
                var arg = _step3.value;
                var argName = arg.name;
                validateName(context, arg);
                if (argNames[argName]) {
                  context.reportError("Argument @".concat(directive.name, "(").concat(argName, ":) can only be defined once."), getAllDirectiveArgNodes(directive, argName));
                  continue;
                }
                argNames[argName] = true;
                if (!(0, _definition.isInputType)(arg.type)) {
                  context.reportError("The type of @".concat(directive.name, "(").concat(argName, ":) must be Input Type ") + "but got: ".concat((0, _inspect.default)(arg.type), "."), getDirectiveArgTypeNode(directive, argName));
                }
              }
            } catch (err) {
              _didIteratorError3 = true;
              _iteratorError3 = err;
            } finally {
              try {
                if (!_iteratorNormalCompletion3 && _iterator3.return != null) {
                  _iterator3.return();
                }
              } finally {
                if (_didIteratorError3) {
                  throw _iteratorError3;
                }
              }
            }
          }
        } catch (err) {
          _didIteratorError2 = true;
          _iteratorError2 = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion2 && _iterator2.return != null) {
              _iterator2.return();
            }
          } finally {
            if (_didIteratorError2) {
              throw _iteratorError2;
            }
          }
        }
      }
      function validateName(context, node) {
        if (context.schema.__allowedLegacyNames.indexOf(node.name) !== -1) {
          return;
        }
        var error = (0, _assertValidName.isValidNameError)(node.name, node.astNode || void 0);
        if (error) {
          context.addError(error);
        }
      }
      function validateTypes(context) {
        var typeMap = context.schema.getTypeMap();
        var _iteratorNormalCompletion4 = true;
        var _didIteratorError4 = false;
        var _iteratorError4 = void 0;
        try {
          for (var _iterator4 = (0, _objectValues.default)(typeMap)[Symbol.iterator](), _step4; !(_iteratorNormalCompletion4 = (_step4 = _iterator4.next()).done); _iteratorNormalCompletion4 = true) {
            var type = _step4.value;
            if (!(0, _definition.isNamedType)(type)) {
              context.reportError("Expected GraphQL named type but got: ".concat((0, _inspect.default)(type), "."), type && type.astNode);
              continue;
            }
            if (!(0, _introspection.isIntrospectionType)(type)) {
              validateName(context, type);
            }
            if ((0, _definition.isObjectType)(type)) {
              validateFields(context, type);
              validateObjectInterfaces(context, type);
            } else if ((0, _definition.isInterfaceType)(type)) {
              validateFields(context, type);
            } else if ((0, _definition.isUnionType)(type)) {
              validateUnionMembers(context, type);
            } else if ((0, _definition.isEnumType)(type)) {
              validateEnumValues(context, type);
            } else if ((0, _definition.isInputObjectType)(type)) {
              validateInputFields(context, type);
            }
          }
        } catch (err) {
          _didIteratorError4 = true;
          _iteratorError4 = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion4 && _iterator4.return != null) {
              _iterator4.return();
            }
          } finally {
            if (_didIteratorError4) {
              throw _iteratorError4;
            }
          }
        }
      }
      function validateFields(context, type) {
        var fields = (0, _objectValues.default)(type.getFields());
        if (fields.length === 0) {
          context.reportError("Type ".concat(type.name, " must define one or more fields."), getAllNodes(type));
        }
        var _iteratorNormalCompletion5 = true;
        var _didIteratorError5 = false;
        var _iteratorError5 = void 0;
        try {
          for (var _iterator5 = fields[Symbol.iterator](), _step5; !(_iteratorNormalCompletion5 = (_step5 = _iterator5.next()).done); _iteratorNormalCompletion5 = true) {
            var field = _step5.value;
            validateName(context, field);
            if (!(0, _definition.isOutputType)(field.type)) {
              context.reportError("The type of ".concat(type.name, ".").concat(field.name, " must be Output Type ") + "but got: ".concat((0, _inspect.default)(field.type), "."), getFieldTypeNode(type, field.name));
            }
            var argNames = /* @__PURE__ */ Object.create(null);
            var _iteratorNormalCompletion6 = true;
            var _didIteratorError6 = false;
            var _iteratorError6 = void 0;
            try {
              for (var _iterator6 = field.args[Symbol.iterator](), _step6; !(_iteratorNormalCompletion6 = (_step6 = _iterator6.next()).done); _iteratorNormalCompletion6 = true) {
                var arg = _step6.value;
                var argName = arg.name;
                validateName(context, arg);
                if (argNames[argName]) {
                  context.reportError("Field argument ".concat(type.name, ".").concat(field.name, "(").concat(argName, ":) can only ") + "be defined once.", getAllFieldArgNodes(type, field.name, argName));
                }
                argNames[argName] = true;
                if (!(0, _definition.isInputType)(arg.type)) {
                  context.reportError("The type of ".concat(type.name, ".").concat(field.name, "(").concat(argName, ":) must be Input ") + "Type but got: ".concat((0, _inspect.default)(arg.type), "."), getFieldArgTypeNode(type, field.name, argName));
                }
              }
            } catch (err) {
              _didIteratorError6 = true;
              _iteratorError6 = err;
            } finally {
              try {
                if (!_iteratorNormalCompletion6 && _iterator6.return != null) {
                  _iterator6.return();
                }
              } finally {
                if (_didIteratorError6) {
                  throw _iteratorError6;
                }
              }
            }
          }
        } catch (err) {
          _didIteratorError5 = true;
          _iteratorError5 = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion5 && _iterator5.return != null) {
              _iterator5.return();
            }
          } finally {
            if (_didIteratorError5) {
              throw _iteratorError5;
            }
          }
        }
      }
      function validateObjectInterfaces(context, object) {
        var implementedTypeNames = /* @__PURE__ */ Object.create(null);
        var _iteratorNormalCompletion7 = true;
        var _didIteratorError7 = false;
        var _iteratorError7 = void 0;
        try {
          for (var _iterator7 = object.getInterfaces()[Symbol.iterator](), _step7; !(_iteratorNormalCompletion7 = (_step7 = _iterator7.next()).done); _iteratorNormalCompletion7 = true) {
            var iface = _step7.value;
            if (!(0, _definition.isInterfaceType)(iface)) {
              context.reportError("Type ".concat((0, _inspect.default)(object), " must only implement Interface types, ") + "it cannot implement ".concat((0, _inspect.default)(iface), "."), getImplementsInterfaceNode(object, iface));
              continue;
            }
            if (implementedTypeNames[iface.name]) {
              context.reportError("Type ".concat(object.name, " can only implement ").concat(iface.name, " once."), getAllImplementsInterfaceNodes(object, iface));
              continue;
            }
            implementedTypeNames[iface.name] = true;
            validateObjectImplementsInterface(context, object, iface);
          }
        } catch (err) {
          _didIteratorError7 = true;
          _iteratorError7 = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion7 && _iterator7.return != null) {
              _iterator7.return();
            }
          } finally {
            if (_didIteratorError7) {
              throw _iteratorError7;
            }
          }
        }
      }
      function validateObjectImplementsInterface(context, object, iface) {
        var objectFieldMap = object.getFields();
        var ifaceFieldMap = iface.getFields();
        var _iteratorNormalCompletion8 = true;
        var _didIteratorError8 = false;
        var _iteratorError8 = void 0;
        try {
          for (var _iterator8 = (0, _objectEntries.default)(ifaceFieldMap)[Symbol.iterator](), _step8; !(_iteratorNormalCompletion8 = (_step8 = _iterator8.next()).done); _iteratorNormalCompletion8 = true) {
            var _ref2 = _step8.value;
            var fieldName = _ref2[0];
            var ifaceField = _ref2[1];
            var objectField = objectFieldMap[fieldName];
            if (!objectField) {
              context.reportError("Interface field ".concat(iface.name, ".").concat(fieldName, " expected but ") + "".concat(object.name, " does not provide it."), [getFieldNode(iface, fieldName)].concat(getAllNodes(object)));
              continue;
            }
            if (!(0, _typeComparators.isTypeSubTypeOf)(context.schema, objectField.type, ifaceField.type)) {
              context.reportError("Interface field ".concat(iface.name, ".").concat(fieldName, " expects type ") + "".concat((0, _inspect.default)(ifaceField.type), " but ").concat(object.name, ".").concat(fieldName, " ") + "is type ".concat((0, _inspect.default)(objectField.type), "."), [getFieldTypeNode(iface, fieldName), getFieldTypeNode(object, fieldName)]);
            }
            var _iteratorNormalCompletion9 = true;
            var _didIteratorError9 = false;
            var _iteratorError9 = void 0;
            try {
              var _loop = function _loop3() {
                var ifaceArg = _step9.value;
                var argName = ifaceArg.name;
                var objectArg = (0, _find.default)(objectField.args, function(arg) {
                  return arg.name === argName;
                });
                if (!objectArg) {
                  context.reportError("Interface field argument ".concat(iface.name, ".").concat(fieldName, "(").concat(argName, ":) ") + "expected but ".concat(object.name, ".").concat(fieldName, " does not provide it."), [getFieldArgNode(iface, fieldName, argName), getFieldNode(object, fieldName)]);
                  return "continue";
                }
                if (!(0, _typeComparators.isEqualType)(ifaceArg.type, objectArg.type)) {
                  context.reportError("Interface field argument ".concat(iface.name, ".").concat(fieldName, "(").concat(argName, ":) ") + "expects type ".concat((0, _inspect.default)(ifaceArg.type), " but ") + "".concat(object.name, ".").concat(fieldName, "(").concat(argName, ":) is type ") + "".concat((0, _inspect.default)(objectArg.type), "."), [getFieldArgTypeNode(iface, fieldName, argName), getFieldArgTypeNode(object, fieldName, argName)]);
                }
              };
              for (var _iterator9 = ifaceField.args[Symbol.iterator](), _step9; !(_iteratorNormalCompletion9 = (_step9 = _iterator9.next()).done); _iteratorNormalCompletion9 = true) {
                var _ret = _loop();
                if (_ret === "continue") continue;
              }
            } catch (err) {
              _didIteratorError9 = true;
              _iteratorError9 = err;
            } finally {
              try {
                if (!_iteratorNormalCompletion9 && _iterator9.return != null) {
                  _iterator9.return();
                }
              } finally {
                if (_didIteratorError9) {
                  throw _iteratorError9;
                }
              }
            }
            var _iteratorNormalCompletion10 = true;
            var _didIteratorError10 = false;
            var _iteratorError10 = void 0;
            try {
              var _loop2 = function _loop22() {
                var objectArg = _step10.value;
                var argName = objectArg.name;
                var ifaceArg = (0, _find.default)(ifaceField.args, function(arg) {
                  return arg.name === argName;
                });
                if (!ifaceArg && (0, _definition.isRequiredArgument)(objectArg)) {
                  context.reportError("Object field ".concat(object.name, ".").concat(fieldName, " includes required ") + "argument ".concat(argName, " that is missing from the Interface field ") + "".concat(iface.name, ".").concat(fieldName, "."), [getFieldArgNode(object, fieldName, argName), getFieldNode(iface, fieldName)]);
                }
              };
              for (var _iterator10 = objectField.args[Symbol.iterator](), _step10; !(_iteratorNormalCompletion10 = (_step10 = _iterator10.next()).done); _iteratorNormalCompletion10 = true) {
                _loop2();
              }
            } catch (err) {
              _didIteratorError10 = true;
              _iteratorError10 = err;
            } finally {
              try {
                if (!_iteratorNormalCompletion10 && _iterator10.return != null) {
                  _iterator10.return();
                }
              } finally {
                if (_didIteratorError10) {
                  throw _iteratorError10;
                }
              }
            }
          }
        } catch (err) {
          _didIteratorError8 = true;
          _iteratorError8 = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion8 && _iterator8.return != null) {
              _iterator8.return();
            }
          } finally {
            if (_didIteratorError8) {
              throw _iteratorError8;
            }
          }
        }
      }
      function validateUnionMembers(context, union) {
        var memberTypes = union.getTypes();
        if (memberTypes.length === 0) {
          context.reportError("Union type ".concat(union.name, " must define one or more member types."), getAllNodes(union));
        }
        var includedTypeNames = /* @__PURE__ */ Object.create(null);
        var _iteratorNormalCompletion11 = true;
        var _didIteratorError11 = false;
        var _iteratorError11 = void 0;
        try {
          for (var _iterator11 = memberTypes[Symbol.iterator](), _step11; !(_iteratorNormalCompletion11 = (_step11 = _iterator11.next()).done); _iteratorNormalCompletion11 = true) {
            var memberType = _step11.value;
            if (includedTypeNames[memberType.name]) {
              context.reportError("Union type ".concat(union.name, " can only include type ") + "".concat(memberType.name, " once."), getUnionMemberTypeNodes(union, memberType.name));
              continue;
            }
            includedTypeNames[memberType.name] = true;
            if (!(0, _definition.isObjectType)(memberType)) {
              context.reportError("Union type ".concat(union.name, " can only include Object types, ") + "it cannot include ".concat((0, _inspect.default)(memberType), "."), getUnionMemberTypeNodes(union, String(memberType)));
            }
          }
        } catch (err) {
          _didIteratorError11 = true;
          _iteratorError11 = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion11 && _iterator11.return != null) {
              _iterator11.return();
            }
          } finally {
            if (_didIteratorError11) {
              throw _iteratorError11;
            }
          }
        }
      }
      function validateEnumValues(context, enumType) {
        var enumValues = enumType.getValues();
        if (enumValues.length === 0) {
          context.reportError("Enum type ".concat(enumType.name, " must define one or more values."), getAllNodes(enumType));
        }
        var _iteratorNormalCompletion12 = true;
        var _didIteratorError12 = false;
        var _iteratorError12 = void 0;
        try {
          for (var _iterator12 = enumValues[Symbol.iterator](), _step12; !(_iteratorNormalCompletion12 = (_step12 = _iterator12.next()).done); _iteratorNormalCompletion12 = true) {
            var enumValue = _step12.value;
            var valueName = enumValue.name;
            validateName(context, enumValue);
            if (valueName === "true" || valueName === "false" || valueName === "null") {
              context.reportError("Enum type ".concat(enumType.name, " cannot include value: ").concat(valueName, "."), enumValue.astNode);
            }
          }
        } catch (err) {
          _didIteratorError12 = true;
          _iteratorError12 = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion12 && _iterator12.return != null) {
              _iterator12.return();
            }
          } finally {
            if (_didIteratorError12) {
              throw _iteratorError12;
            }
          }
        }
      }
      function validateInputFields(context, inputObj) {
        var fields = (0, _objectValues.default)(inputObj.getFields());
        if (fields.length === 0) {
          context.reportError("Input Object type ".concat(inputObj.name, " must define one or more fields."), getAllNodes(inputObj));
        }
        var _iteratorNormalCompletion13 = true;
        var _didIteratorError13 = false;
        var _iteratorError13 = void 0;
        try {
          for (var _iterator13 = fields[Symbol.iterator](), _step13; !(_iteratorNormalCompletion13 = (_step13 = _iterator13.next()).done); _iteratorNormalCompletion13 = true) {
            var field = _step13.value;
            validateName(context, field);
            if (!(0, _definition.isInputType)(field.type)) {
              context.reportError("The type of ".concat(inputObj.name, ".").concat(field.name, " must be Input Type ") + "but got: ".concat((0, _inspect.default)(field.type), "."), field.astNode && field.astNode.type);
            }
          }
        } catch (err) {
          _didIteratorError13 = true;
          _iteratorError13 = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion13 && _iterator13.return != null) {
              _iterator13.return();
            }
          } finally {
            if (_didIteratorError13) {
              throw _iteratorError13;
            }
          }
        }
      }
      function getAllNodes(object) {
        var astNode = object.astNode, extensionASTNodes = object.extensionASTNodes;
        return astNode ? extensionASTNodes ? [astNode].concat(extensionASTNodes) : [astNode] : extensionASTNodes || [];
      }
      function getAllSubNodes(object, getter) {
        var result = [];
        var _iteratorNormalCompletion14 = true;
        var _didIteratorError14 = false;
        var _iteratorError14 = void 0;
        try {
          for (var _iterator14 = getAllNodes(object)[Symbol.iterator](), _step14; !(_iteratorNormalCompletion14 = (_step14 = _iterator14.next()).done); _iteratorNormalCompletion14 = true) {
            var astNode = _step14.value;
            if (astNode) {
              var subNodes = getter(astNode);
              if (subNodes) {
                result = result.concat(subNodes);
              }
            }
          }
        } catch (err) {
          _didIteratorError14 = true;
          _iteratorError14 = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion14 && _iterator14.return != null) {
              _iterator14.return();
            }
          } finally {
            if (_didIteratorError14) {
              throw _iteratorError14;
            }
          }
        }
        return result;
      }
      function getImplementsInterfaceNode(type, iface) {
        return getAllImplementsInterfaceNodes(type, iface)[0];
      }
      function getAllImplementsInterfaceNodes(type, iface) {
        return getAllSubNodes(type, function(typeNode) {
          return typeNode.interfaces;
        }).filter(function(ifaceNode) {
          return ifaceNode.name.value === iface.name;
        });
      }
      function getFieldNode(type, fieldName) {
        return (0, _find.default)(getAllSubNodes(type, function(typeNode) {
          return typeNode.fields;
        }), function(fieldNode) {
          return fieldNode.name.value === fieldName;
        });
      }
      function getFieldTypeNode(type, fieldName) {
        var fieldNode = getFieldNode(type, fieldName);
        return fieldNode && fieldNode.type;
      }
      function getFieldArgNode(type, fieldName, argName) {
        return getAllFieldArgNodes(type, fieldName, argName)[0];
      }
      function getAllFieldArgNodes(type, fieldName, argName) {
        var argNodes = [];
        var fieldNode = getFieldNode(type, fieldName);
        if (fieldNode && fieldNode.arguments) {
          var _iteratorNormalCompletion15 = true;
          var _didIteratorError15 = false;
          var _iteratorError15 = void 0;
          try {
            for (var _iterator15 = fieldNode.arguments[Symbol.iterator](), _step15; !(_iteratorNormalCompletion15 = (_step15 = _iterator15.next()).done); _iteratorNormalCompletion15 = true) {
              var node = _step15.value;
              if (node.name.value === argName) {
                argNodes.push(node);
              }
            }
          } catch (err) {
            _didIteratorError15 = true;
            _iteratorError15 = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion15 && _iterator15.return != null) {
                _iterator15.return();
              }
            } finally {
              if (_didIteratorError15) {
                throw _iteratorError15;
              }
            }
          }
        }
        return argNodes;
      }
      function getFieldArgTypeNode(type, fieldName, argName) {
        var fieldArgNode = getFieldArgNode(type, fieldName, argName);
        return fieldArgNode && fieldArgNode.type;
      }
      function getAllDirectiveArgNodes(directive, argName) {
        return getAllSubNodes(directive, function(directiveNode) {
          return directiveNode.arguments;
        }).filter(function(argNode) {
          return argNode.name.value === argName;
        });
      }
      function getDirectiveArgTypeNode(directive, argName) {
        var argNode = getAllDirectiveArgNodes(directive, argName)[0];
        return argNode && argNode.type;
      }
      function getUnionMemberTypeNodes(union, typeName) {
        return getAllSubNodes(union, function(unionNode) {
          return unionNode.types;
        }).filter(function(typeNode) {
          return typeNode.name.value === typeName;
        });
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/language/source.js
  var require_source = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/language/source.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.Source = void 0;
      var _invariant = _interopRequireDefault(require_invariant());
      var _defineToStringTag = _interopRequireDefault(require_defineToStringTag());
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      var Source = function Source2(body, name, locationOffset) {
        this.body = body;
        this.name = name || "GraphQL request";
        this.locationOffset = locationOffset || {
          line: 1,
          column: 1
        };
        !(this.locationOffset.line > 0) ? (0, _invariant.default)(0, "line in locationOffset is 1-indexed and must be positive") : void 0;
        !(this.locationOffset.column > 0) ? (0, _invariant.default)(0, "column in locationOffset is 1-indexed and must be positive") : void 0;
      };
      exports.Source = Source;
      (0, _defineToStringTag.default)(Source);
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/error/syntaxError.js
  var require_syntaxError = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/error/syntaxError.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.syntaxError = syntaxError;
      var _GraphQLError = require_GraphQLError();
      function syntaxError(source, position, description) {
        return new _GraphQLError.GraphQLError("Syntax Error: ".concat(description), void 0, source, [position]);
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/error/locatedError.js
  var require_locatedError = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/error/locatedError.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.locatedError = locatedError;
      var _GraphQLError = require_GraphQLError();
      function locatedError(originalError, nodes, path) {
        if (originalError && Array.isArray(originalError.path)) {
          return originalError;
        }
        return new _GraphQLError.GraphQLError(originalError && originalError.message, originalError && originalError.nodes || nodes, originalError && originalError.source, originalError && originalError.positions, path, originalError);
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/error/formatError.js
  var require_formatError = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/error/formatError.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.formatError = formatError;
      var _invariant = _interopRequireDefault(require_invariant());
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function formatError(error) {
        !error ? (0, _invariant.default)(0, "Received null or undefined error.") : void 0;
        var message = error.message || "An unknown error occurred.";
        var locations = error.locations;
        var path = error.path;
        var extensions = error.extensions;
        return extensions ? {
          message,
          locations,
          path,
          extensions
        } : {
          message,
          locations,
          path
        };
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/error/index.js
  var require_error = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/error/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "GraphQLError", {
        enumerable: true,
        get: function get() {
          return _GraphQLError.GraphQLError;
        }
      });
      Object.defineProperty(exports, "syntaxError", {
        enumerable: true,
        get: function get() {
          return _syntaxError.syntaxError;
        }
      });
      Object.defineProperty(exports, "locatedError", {
        enumerable: true,
        get: function get() {
          return _locatedError.locatedError;
        }
      });
      Object.defineProperty(exports, "printError", {
        enumerable: true,
        get: function get() {
          return _printError.printError;
        }
      });
      Object.defineProperty(exports, "formatError", {
        enumerable: true,
        get: function get() {
          return _formatError.formatError;
        }
      });
      var _GraphQLError = require_GraphQLError();
      var _syntaxError = require_syntaxError();
      var _locatedError = require_locatedError();
      var _printError = require_printError();
      var _formatError = require_formatError();
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/language/blockStringValue.js
  var require_blockStringValue = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/language/blockStringValue.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = blockStringValue;
      function blockStringValue(rawString) {
        var lines = rawString.split(/\r\n|[\n\r]/g);
        var commonIndent = null;
        for (var i = 1; i < lines.length; i++) {
          var line = lines[i];
          var indent = leadingWhitespace(line);
          if (indent < line.length && (commonIndent === null || indent < commonIndent)) {
            commonIndent = indent;
            if (commonIndent === 0) {
              break;
            }
          }
        }
        if (commonIndent) {
          for (var _i = 1; _i < lines.length; _i++) {
            lines[_i] = lines[_i].slice(commonIndent);
          }
        }
        while (lines.length > 0 && isBlank(lines[0])) {
          lines.shift();
        }
        while (lines.length > 0 && isBlank(lines[lines.length - 1])) {
          lines.pop();
        }
        return lines.join("\n");
      }
      function leadingWhitespace(str) {
        var i = 0;
        while (i < str.length && (str[i] === " " || str[i] === "	")) {
          i++;
        }
        return i;
      }
      function isBlank(str) {
        return leadingWhitespace(str) === str.length;
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/language/lexer.js
  var require_lexer = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/language/lexer.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.createLexer = createLexer;
      exports.getTokenDesc = getTokenDesc;
      exports.TokenKind = void 0;
      var _defineToJSON = _interopRequireDefault(require_defineToJSON());
      var _error = require_error();
      var _blockStringValue = _interopRequireDefault(require_blockStringValue());
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function createLexer(source, options) {
        var startOfFileToken = new Tok(TokenKind.SOF, 0, 0, 0, 0, null);
        var lexer = {
          source,
          options,
          lastToken: startOfFileToken,
          token: startOfFileToken,
          line: 1,
          lineStart: 0,
          advance: advanceLexer,
          lookahead
        };
        return lexer;
      }
      function advanceLexer() {
        this.lastToken = this.token;
        var token = this.token = this.lookahead();
        return token;
      }
      function lookahead() {
        var token = this.token;
        if (token.kind !== TokenKind.EOF) {
          do {
            token = token.next || (token.next = readToken(this, token));
          } while (token.kind === TokenKind.COMMENT);
        }
        return token;
      }
      var TokenKind = Object.freeze({
        SOF: "<SOF>",
        EOF: "<EOF>",
        BANG: "!",
        DOLLAR: "$",
        AMP: "&",
        PAREN_L: "(",
        PAREN_R: ")",
        SPREAD: "...",
        COLON: ":",
        EQUALS: "=",
        AT: "@",
        BRACKET_L: "[",
        BRACKET_R: "]",
        BRACE_L: "{",
        PIPE: "|",
        BRACE_R: "}",
        NAME: "Name",
        INT: "Int",
        FLOAT: "Float",
        STRING: "String",
        BLOCK_STRING: "BlockString",
        COMMENT: "Comment"
      });
      exports.TokenKind = TokenKind;
      function getTokenDesc(token) {
        var value = token.value;
        return value ? "".concat(token.kind, ' "').concat(value, '"') : token.kind;
      }
      var charCodeAt = String.prototype.charCodeAt;
      var slice = String.prototype.slice;
      function Tok(kind, start, end, line, column, prev, value) {
        this.kind = kind;
        this.start = start;
        this.end = end;
        this.line = line;
        this.column = column;
        this.value = value;
        this.prev = prev;
        this.next = null;
      }
      (0, _defineToJSON.default)(Tok, function() {
        return {
          kind: this.kind,
          value: this.value,
          line: this.line,
          column: this.column
        };
      });
      function printCharCode(code) {
        return (
          // NaN/undefined represents access beyond the end of the file.
          isNaN(code) ? TokenKind.EOF : (
            // Trust JSON for ASCII.
            code < 127 ? JSON.stringify(String.fromCharCode(code)) : (
              // Otherwise print the escaped form.
              '"\\u'.concat(("00" + code.toString(16).toUpperCase()).slice(-4), '"')
            )
          )
        );
      }
      function readToken(lexer, prev) {
        var source = lexer.source;
        var body = source.body;
        var bodyLength = body.length;
        var pos = positionAfterWhitespace(body, prev.end, lexer);
        var line = lexer.line;
        var col = 1 + pos - lexer.lineStart;
        if (pos >= bodyLength) {
          return new Tok(TokenKind.EOF, bodyLength, bodyLength, line, col, prev);
        }
        var code = charCodeAt.call(body, pos);
        switch (code) {
          // !
          case 33:
            return new Tok(TokenKind.BANG, pos, pos + 1, line, col, prev);
          // #
          case 35:
            return readComment(source, pos, line, col, prev);
          // $
          case 36:
            return new Tok(TokenKind.DOLLAR, pos, pos + 1, line, col, prev);
          // &
          case 38:
            return new Tok(TokenKind.AMP, pos, pos + 1, line, col, prev);
          // (
          case 40:
            return new Tok(TokenKind.PAREN_L, pos, pos + 1, line, col, prev);
          // )
          case 41:
            return new Tok(TokenKind.PAREN_R, pos, pos + 1, line, col, prev);
          // .
          case 46:
            if (charCodeAt.call(body, pos + 1) === 46 && charCodeAt.call(body, pos + 2) === 46) {
              return new Tok(TokenKind.SPREAD, pos, pos + 3, line, col, prev);
            }
            break;
          // :
          case 58:
            return new Tok(TokenKind.COLON, pos, pos + 1, line, col, prev);
          // =
          case 61:
            return new Tok(TokenKind.EQUALS, pos, pos + 1, line, col, prev);
          // @
          case 64:
            return new Tok(TokenKind.AT, pos, pos + 1, line, col, prev);
          // [
          case 91:
            return new Tok(TokenKind.BRACKET_L, pos, pos + 1, line, col, prev);
          // ]
          case 93:
            return new Tok(TokenKind.BRACKET_R, pos, pos + 1, line, col, prev);
          // {
          case 123:
            return new Tok(TokenKind.BRACE_L, pos, pos + 1, line, col, prev);
          // |
          case 124:
            return new Tok(TokenKind.PIPE, pos, pos + 1, line, col, prev);
          // }
          case 125:
            return new Tok(TokenKind.BRACE_R, pos, pos + 1, line, col, prev);
          // A-Z _ a-z
          case 65:
          case 66:
          case 67:
          case 68:
          case 69:
          case 70:
          case 71:
          case 72:
          case 73:
          case 74:
          case 75:
          case 76:
          case 77:
          case 78:
          case 79:
          case 80:
          case 81:
          case 82:
          case 83:
          case 84:
          case 85:
          case 86:
          case 87:
          case 88:
          case 89:
          case 90:
          case 95:
          case 97:
          case 98:
          case 99:
          case 100:
          case 101:
          case 102:
          case 103:
          case 104:
          case 105:
          case 106:
          case 107:
          case 108:
          case 109:
          case 110:
          case 111:
          case 112:
          case 113:
          case 114:
          case 115:
          case 116:
          case 117:
          case 118:
          case 119:
          case 120:
          case 121:
          case 122:
            return readName(source, pos, line, col, prev);
          // - 0-9
          case 45:
          case 48:
          case 49:
          case 50:
          case 51:
          case 52:
          case 53:
          case 54:
          case 55:
          case 56:
          case 57:
            return readNumber(source, pos, code, line, col, prev);
          // "
          case 34:
            if (charCodeAt.call(body, pos + 1) === 34 && charCodeAt.call(body, pos + 2) === 34) {
              return readBlockString(source, pos, line, col, prev, lexer);
            }
            return readString(source, pos, line, col, prev);
        }
        throw (0, _error.syntaxError)(source, pos, unexpectedCharacterMessage(code));
      }
      function unexpectedCharacterMessage(code) {
        if (code < 32 && code !== 9 && code !== 10 && code !== 13) {
          return "Cannot contain the invalid character ".concat(printCharCode(code), ".");
        }
        if (code === 39) {
          return `Unexpected single quote character ('), did you mean to use a double quote (")?`;
        }
        return "Cannot parse the unexpected character ".concat(printCharCode(code), ".");
      }
      function positionAfterWhitespace(body, startPosition, lexer) {
        var bodyLength = body.length;
        var position = startPosition;
        while (position < bodyLength) {
          var code = charCodeAt.call(body, position);
          if (code === 9 || code === 32 || code === 44 || code === 65279) {
            ++position;
          } else if (code === 10) {
            ++position;
            ++lexer.line;
            lexer.lineStart = position;
          } else if (code === 13) {
            if (charCodeAt.call(body, position + 1) === 10) {
              position += 2;
            } else {
              ++position;
            }
            ++lexer.line;
            lexer.lineStart = position;
          } else {
            break;
          }
        }
        return position;
      }
      function readComment(source, start, line, col, prev) {
        var body = source.body;
        var code;
        var position = start;
        do {
          code = charCodeAt.call(body, ++position);
        } while (code !== null && // SourceCharacter but not LineTerminator
        (code > 31 || code === 9));
        return new Tok(TokenKind.COMMENT, start, position, line, col, prev, slice.call(body, start + 1, position));
      }
      function readNumber(source, start, firstCode, line, col, prev) {
        var body = source.body;
        var code = firstCode;
        var position = start;
        var isFloat = false;
        if (code === 45) {
          code = charCodeAt.call(body, ++position);
        }
        if (code === 48) {
          code = charCodeAt.call(body, ++position);
          if (code >= 48 && code <= 57) {
            throw (0, _error.syntaxError)(source, position, "Invalid number, unexpected digit after 0: ".concat(printCharCode(code), "."));
          }
        } else {
          position = readDigits(source, position, code);
          code = charCodeAt.call(body, position);
        }
        if (code === 46) {
          isFloat = true;
          code = charCodeAt.call(body, ++position);
          position = readDigits(source, position, code);
          code = charCodeAt.call(body, position);
        }
        if (code === 69 || code === 101) {
          isFloat = true;
          code = charCodeAt.call(body, ++position);
          if (code === 43 || code === 45) {
            code = charCodeAt.call(body, ++position);
          }
          position = readDigits(source, position, code);
        }
        return new Tok(isFloat ? TokenKind.FLOAT : TokenKind.INT, start, position, line, col, prev, slice.call(body, start, position));
      }
      function readDigits(source, start, firstCode) {
        var body = source.body;
        var position = start;
        var code = firstCode;
        if (code >= 48 && code <= 57) {
          do {
            code = charCodeAt.call(body, ++position);
          } while (code >= 48 && code <= 57);
          return position;
        }
        throw (0, _error.syntaxError)(source, position, "Invalid number, expected digit but got: ".concat(printCharCode(code), "."));
      }
      function readString(source, start, line, col, prev) {
        var body = source.body;
        var position = start + 1;
        var chunkStart = position;
        var code = 0;
        var value = "";
        while (position < body.length && (code = charCodeAt.call(body, position)) !== null && // not LineTerminator
        code !== 10 && code !== 13) {
          if (code === 34) {
            value += slice.call(body, chunkStart, position);
            return new Tok(TokenKind.STRING, start, position + 1, line, col, prev, value);
          }
          if (code < 32 && code !== 9) {
            throw (0, _error.syntaxError)(source, position, "Invalid character within String: ".concat(printCharCode(code), "."));
          }
          ++position;
          if (code === 92) {
            value += slice.call(body, chunkStart, position - 1);
            code = charCodeAt.call(body, position);
            switch (code) {
              case 34:
                value += '"';
                break;
              case 47:
                value += "/";
                break;
              case 92:
                value += "\\";
                break;
              case 98:
                value += "\b";
                break;
              case 102:
                value += "\f";
                break;
              case 110:
                value += "\n";
                break;
              case 114:
                value += "\r";
                break;
              case 116:
                value += "	";
                break;
              case 117:
                var charCode = uniCharCode(charCodeAt.call(body, position + 1), charCodeAt.call(body, position + 2), charCodeAt.call(body, position + 3), charCodeAt.call(body, position + 4));
                if (charCode < 0) {
                  throw (0, _error.syntaxError)(source, position, "Invalid character escape sequence: " + "\\u".concat(body.slice(position + 1, position + 5), "."));
                }
                value += String.fromCharCode(charCode);
                position += 4;
                break;
              default:
                throw (0, _error.syntaxError)(source, position, "Invalid character escape sequence: \\".concat(String.fromCharCode(code), "."));
            }
            ++position;
            chunkStart = position;
          }
        }
        throw (0, _error.syntaxError)(source, position, "Unterminated string.");
      }
      function readBlockString(source, start, line, col, prev, lexer) {
        var body = source.body;
        var position = start + 3;
        var chunkStart = position;
        var code = 0;
        var rawValue = "";
        while (position < body.length && (code = charCodeAt.call(body, position)) !== null) {
          if (code === 34 && charCodeAt.call(body, position + 1) === 34 && charCodeAt.call(body, position + 2) === 34) {
            rawValue += slice.call(body, chunkStart, position);
            return new Tok(TokenKind.BLOCK_STRING, start, position + 3, line, col, prev, (0, _blockStringValue.default)(rawValue));
          }
          if (code < 32 && code !== 9 && code !== 10 && code !== 13) {
            throw (0, _error.syntaxError)(source, position, "Invalid character within String: ".concat(printCharCode(code), "."));
          }
          if (code === 10) {
            ++position;
            ++lexer.line;
            lexer.lineStart = position;
          } else if (code === 13) {
            if (charCodeAt.call(body, position + 1) === 10) {
              position += 2;
            } else {
              ++position;
            }
            ++lexer.line;
            lexer.lineStart = position;
          } else if (
            // Escape Triple-Quote (\""")
            code === 92 && charCodeAt.call(body, position + 1) === 34 && charCodeAt.call(body, position + 2) === 34 && charCodeAt.call(body, position + 3) === 34
          ) {
            rawValue += slice.call(body, chunkStart, position) + '"""';
            position += 4;
            chunkStart = position;
          } else {
            ++position;
          }
        }
        throw (0, _error.syntaxError)(source, position, "Unterminated string.");
      }
      function uniCharCode(a, b, c, d) {
        return char2hex(a) << 12 | char2hex(b) << 8 | char2hex(c) << 4 | char2hex(d);
      }
      function char2hex(a) {
        return a >= 48 && a <= 57 ? a - 48 : a >= 65 && a <= 70 ? a - 55 : a >= 97 && a <= 102 ? a - 87 : -1;
      }
      function readName(source, start, line, col, prev) {
        var body = source.body;
        var bodyLength = body.length;
        var position = start + 1;
        var code = 0;
        while (position !== bodyLength && (code = charCodeAt.call(body, position)) !== null && (code === 95 || // _
        code >= 48 && code <= 57 || // 0-9
        code >= 65 && code <= 90 || // A-Z
        code >= 97 && code <= 122)) {
          ++position;
        }
        return new Tok(TokenKind.NAME, start, position, line, col, prev, slice.call(body, start, position));
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/language/parser.js
  var require_parser = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/language/parser.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.parse = parse;
      exports.parseValue = parseValue;
      exports.parseType = parseType;
      exports.parseConstValue = parseConstValue;
      exports.parseTypeReference = parseTypeReference;
      exports.parseNamedType = parseNamedType;
      var _inspect = _interopRequireDefault(require_inspect());
      var _defineToJSON = _interopRequireDefault(require_defineToJSON());
      var _source = require_source();
      var _error = require_error();
      var _lexer = require_lexer();
      var _kinds = require_kinds();
      var _directiveLocation = require_directiveLocation();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function parse(source, options) {
        var sourceObj = typeof source === "string" ? new _source.Source(source) : source;
        if (!(sourceObj instanceof _source.Source)) {
          throw new TypeError("Must provide Source. Received: ".concat((0, _inspect.default)(sourceObj)));
        }
        var lexer = (0, _lexer.createLexer)(sourceObj, options || {});
        return parseDocument(lexer);
      }
      function parseValue(source, options) {
        var sourceObj = typeof source === "string" ? new _source.Source(source) : source;
        var lexer = (0, _lexer.createLexer)(sourceObj, options || {});
        expect(lexer, _lexer.TokenKind.SOF);
        var value = parseValueLiteral(lexer, false);
        expect(lexer, _lexer.TokenKind.EOF);
        return value;
      }
      function parseType(source, options) {
        var sourceObj = typeof source === "string" ? new _source.Source(source) : source;
        var lexer = (0, _lexer.createLexer)(sourceObj, options || {});
        expect(lexer, _lexer.TokenKind.SOF);
        var type = parseTypeReference(lexer);
        expect(lexer, _lexer.TokenKind.EOF);
        return type;
      }
      function parseName(lexer) {
        var token = expect(lexer, _lexer.TokenKind.NAME);
        return {
          kind: _kinds.Kind.NAME,
          value: token.value,
          loc: loc(lexer, token)
        };
      }
      function parseDocument(lexer) {
        var start = lexer.token;
        return {
          kind: _kinds.Kind.DOCUMENT,
          definitions: many(lexer, _lexer.TokenKind.SOF, parseDefinition, _lexer.TokenKind.EOF),
          loc: loc(lexer, start)
        };
      }
      function parseDefinition(lexer) {
        if (peek(lexer, _lexer.TokenKind.NAME)) {
          switch (lexer.token.value) {
            case "query":
            case "mutation":
            case "subscription":
            case "fragment":
              return parseExecutableDefinition(lexer);
            case "schema":
            case "scalar":
            case "type":
            case "interface":
            case "union":
            case "enum":
            case "input":
            case "directive":
              return parseTypeSystemDefinition(lexer);
            case "extend":
              return parseTypeSystemExtension(lexer);
          }
        } else if (peek(lexer, _lexer.TokenKind.BRACE_L)) {
          return parseExecutableDefinition(lexer);
        } else if (peekDescription(lexer)) {
          return parseTypeSystemDefinition(lexer);
        }
        throw unexpected(lexer);
      }
      function parseExecutableDefinition(lexer) {
        if (peek(lexer, _lexer.TokenKind.NAME)) {
          switch (lexer.token.value) {
            case "query":
            case "mutation":
            case "subscription":
              return parseOperationDefinition(lexer);
            case "fragment":
              return parseFragmentDefinition(lexer);
          }
        } else if (peek(lexer, _lexer.TokenKind.BRACE_L)) {
          return parseOperationDefinition(lexer);
        }
        throw unexpected(lexer);
      }
      function parseOperationDefinition(lexer) {
        var start = lexer.token;
        if (peek(lexer, _lexer.TokenKind.BRACE_L)) {
          return {
            kind: _kinds.Kind.OPERATION_DEFINITION,
            operation: "query",
            name: void 0,
            variableDefinitions: [],
            directives: [],
            selectionSet: parseSelectionSet(lexer),
            loc: loc(lexer, start)
          };
        }
        var operation = parseOperationType(lexer);
        var name;
        if (peek(lexer, _lexer.TokenKind.NAME)) {
          name = parseName(lexer);
        }
        return {
          kind: _kinds.Kind.OPERATION_DEFINITION,
          operation,
          name,
          variableDefinitions: parseVariableDefinitions(lexer),
          directives: parseDirectives(lexer, false),
          selectionSet: parseSelectionSet(lexer),
          loc: loc(lexer, start)
        };
      }
      function parseOperationType(lexer) {
        var operationToken = expect(lexer, _lexer.TokenKind.NAME);
        switch (operationToken.value) {
          case "query":
            return "query";
          case "mutation":
            return "mutation";
          case "subscription":
            return "subscription";
        }
        throw unexpected(lexer, operationToken);
      }
      function parseVariableDefinitions(lexer) {
        return peek(lexer, _lexer.TokenKind.PAREN_L) ? many(lexer, _lexer.TokenKind.PAREN_L, parseVariableDefinition, _lexer.TokenKind.PAREN_R) : [];
      }
      function parseVariableDefinition(lexer) {
        var start = lexer.token;
        return {
          kind: _kinds.Kind.VARIABLE_DEFINITION,
          variable: parseVariable(lexer),
          type: (expect(lexer, _lexer.TokenKind.COLON), parseTypeReference(lexer)),
          defaultValue: skip(lexer, _lexer.TokenKind.EQUALS) ? parseValueLiteral(lexer, true) : void 0,
          directives: parseDirectives(lexer, true),
          loc: loc(lexer, start)
        };
      }
      function parseVariable(lexer) {
        var start = lexer.token;
        expect(lexer, _lexer.TokenKind.DOLLAR);
        return {
          kind: _kinds.Kind.VARIABLE,
          name: parseName(lexer),
          loc: loc(lexer, start)
        };
      }
      function parseSelectionSet(lexer) {
        var start = lexer.token;
        return {
          kind: _kinds.Kind.SELECTION_SET,
          selections: many(lexer, _lexer.TokenKind.BRACE_L, parseSelection, _lexer.TokenKind.BRACE_R),
          loc: loc(lexer, start)
        };
      }
      function parseSelection(lexer) {
        return peek(lexer, _lexer.TokenKind.SPREAD) ? parseFragment(lexer) : parseField(lexer);
      }
      function parseField(lexer) {
        var start = lexer.token;
        var nameOrAlias = parseName(lexer);
        var alias;
        var name;
        if (skip(lexer, _lexer.TokenKind.COLON)) {
          alias = nameOrAlias;
          name = parseName(lexer);
        } else {
          name = nameOrAlias;
        }
        return {
          kind: _kinds.Kind.FIELD,
          alias,
          name,
          arguments: parseArguments(lexer, false),
          directives: parseDirectives(lexer, false),
          selectionSet: peek(lexer, _lexer.TokenKind.BRACE_L) ? parseSelectionSet(lexer) : void 0,
          loc: loc(lexer, start)
        };
      }
      function parseArguments(lexer, isConst) {
        var item = isConst ? parseConstArgument : parseArgument;
        return peek(lexer, _lexer.TokenKind.PAREN_L) ? many(lexer, _lexer.TokenKind.PAREN_L, item, _lexer.TokenKind.PAREN_R) : [];
      }
      function parseArgument(lexer) {
        var start = lexer.token;
        return {
          kind: _kinds.Kind.ARGUMENT,
          name: parseName(lexer),
          value: (expect(lexer, _lexer.TokenKind.COLON), parseValueLiteral(lexer, false)),
          loc: loc(lexer, start)
        };
      }
      function parseConstArgument(lexer) {
        var start = lexer.token;
        return {
          kind: _kinds.Kind.ARGUMENT,
          name: parseName(lexer),
          value: (expect(lexer, _lexer.TokenKind.COLON), parseConstValue(lexer)),
          loc: loc(lexer, start)
        };
      }
      function parseFragment(lexer) {
        var start = lexer.token;
        expect(lexer, _lexer.TokenKind.SPREAD);
        var hasTypeCondition = skipKeyword(lexer, "on");
        if (!hasTypeCondition && peek(lexer, _lexer.TokenKind.NAME)) {
          return {
            kind: _kinds.Kind.FRAGMENT_SPREAD,
            name: parseFragmentName(lexer),
            directives: parseDirectives(lexer, false),
            loc: loc(lexer, start)
          };
        }
        return {
          kind: _kinds.Kind.INLINE_FRAGMENT,
          typeCondition: hasTypeCondition ? parseNamedType(lexer) : void 0,
          directives: parseDirectives(lexer, false),
          selectionSet: parseSelectionSet(lexer),
          loc: loc(lexer, start)
        };
      }
      function parseFragmentDefinition(lexer) {
        var start = lexer.token;
        expectKeyword(lexer, "fragment");
        if (lexer.options.experimentalFragmentVariables) {
          return {
            kind: _kinds.Kind.FRAGMENT_DEFINITION,
            name: parseFragmentName(lexer),
            variableDefinitions: parseVariableDefinitions(lexer),
            typeCondition: (expectKeyword(lexer, "on"), parseNamedType(lexer)),
            directives: parseDirectives(lexer, false),
            selectionSet: parseSelectionSet(lexer),
            loc: loc(lexer, start)
          };
        }
        return {
          kind: _kinds.Kind.FRAGMENT_DEFINITION,
          name: parseFragmentName(lexer),
          typeCondition: (expectKeyword(lexer, "on"), parseNamedType(lexer)),
          directives: parseDirectives(lexer, false),
          selectionSet: parseSelectionSet(lexer),
          loc: loc(lexer, start)
        };
      }
      function parseFragmentName(lexer) {
        if (lexer.token.value === "on") {
          throw unexpected(lexer);
        }
        return parseName(lexer);
      }
      function parseValueLiteral(lexer, isConst) {
        var token = lexer.token;
        switch (token.kind) {
          case _lexer.TokenKind.BRACKET_L:
            return parseList(lexer, isConst);
          case _lexer.TokenKind.BRACE_L:
            return parseObject(lexer, isConst);
          case _lexer.TokenKind.INT:
            lexer.advance();
            return {
              kind: _kinds.Kind.INT,
              value: token.value,
              loc: loc(lexer, token)
            };
          case _lexer.TokenKind.FLOAT:
            lexer.advance();
            return {
              kind: _kinds.Kind.FLOAT,
              value: token.value,
              loc: loc(lexer, token)
            };
          case _lexer.TokenKind.STRING:
          case _lexer.TokenKind.BLOCK_STRING:
            return parseStringLiteral(lexer);
          case _lexer.TokenKind.NAME:
            if (token.value === "true" || token.value === "false") {
              lexer.advance();
              return {
                kind: _kinds.Kind.BOOLEAN,
                value: token.value === "true",
                loc: loc(lexer, token)
              };
            } else if (token.value === "null") {
              lexer.advance();
              return {
                kind: _kinds.Kind.NULL,
                loc: loc(lexer, token)
              };
            }
            lexer.advance();
            return {
              kind: _kinds.Kind.ENUM,
              value: token.value,
              loc: loc(lexer, token)
            };
          case _lexer.TokenKind.DOLLAR:
            if (!isConst) {
              return parseVariable(lexer);
            }
            break;
        }
        throw unexpected(lexer);
      }
      function parseStringLiteral(lexer) {
        var token = lexer.token;
        lexer.advance();
        return {
          kind: _kinds.Kind.STRING,
          value: token.value,
          block: token.kind === _lexer.TokenKind.BLOCK_STRING,
          loc: loc(lexer, token)
        };
      }
      function parseConstValue(lexer) {
        return parseValueLiteral(lexer, true);
      }
      function parseValueValue(lexer) {
        return parseValueLiteral(lexer, false);
      }
      function parseList(lexer, isConst) {
        var start = lexer.token;
        var item = isConst ? parseConstValue : parseValueValue;
        return {
          kind: _kinds.Kind.LIST,
          values: any(lexer, _lexer.TokenKind.BRACKET_L, item, _lexer.TokenKind.BRACKET_R),
          loc: loc(lexer, start)
        };
      }
      function parseObject(lexer, isConst) {
        var start = lexer.token;
        expect(lexer, _lexer.TokenKind.BRACE_L);
        var fields = [];
        while (!skip(lexer, _lexer.TokenKind.BRACE_R)) {
          fields.push(parseObjectField(lexer, isConst));
        }
        return {
          kind: _kinds.Kind.OBJECT,
          fields,
          loc: loc(lexer, start)
        };
      }
      function parseObjectField(lexer, isConst) {
        var start = lexer.token;
        return {
          kind: _kinds.Kind.OBJECT_FIELD,
          name: parseName(lexer),
          value: (expect(lexer, _lexer.TokenKind.COLON), parseValueLiteral(lexer, isConst)),
          loc: loc(lexer, start)
        };
      }
      function parseDirectives(lexer, isConst) {
        var directives = [];
        while (peek(lexer, _lexer.TokenKind.AT)) {
          directives.push(parseDirective(lexer, isConst));
        }
        return directives;
      }
      function parseDirective(lexer, isConst) {
        var start = lexer.token;
        expect(lexer, _lexer.TokenKind.AT);
        return {
          kind: _kinds.Kind.DIRECTIVE,
          name: parseName(lexer),
          arguments: parseArguments(lexer, isConst),
          loc: loc(lexer, start)
        };
      }
      function parseTypeReference(lexer) {
        var start = lexer.token;
        var type;
        if (skip(lexer, _lexer.TokenKind.BRACKET_L)) {
          type = parseTypeReference(lexer);
          expect(lexer, _lexer.TokenKind.BRACKET_R);
          type = {
            kind: _kinds.Kind.LIST_TYPE,
            type,
            loc: loc(lexer, start)
          };
        } else {
          type = parseNamedType(lexer);
        }
        if (skip(lexer, _lexer.TokenKind.BANG)) {
          return {
            kind: _kinds.Kind.NON_NULL_TYPE,
            type,
            loc: loc(lexer, start)
          };
        }
        return type;
      }
      function parseNamedType(lexer) {
        var start = lexer.token;
        return {
          kind: _kinds.Kind.NAMED_TYPE,
          name: parseName(lexer),
          loc: loc(lexer, start)
        };
      }
      function parseTypeSystemDefinition(lexer) {
        var keywordToken = peekDescription(lexer) ? lexer.lookahead() : lexer.token;
        if (keywordToken.kind === _lexer.TokenKind.NAME) {
          switch (keywordToken.value) {
            case "schema":
              return parseSchemaDefinition(lexer);
            case "scalar":
              return parseScalarTypeDefinition(lexer);
            case "type":
              return parseObjectTypeDefinition(lexer);
            case "interface":
              return parseInterfaceTypeDefinition(lexer);
            case "union":
              return parseUnionTypeDefinition(lexer);
            case "enum":
              return parseEnumTypeDefinition(lexer);
            case "input":
              return parseInputObjectTypeDefinition(lexer);
            case "directive":
              return parseDirectiveDefinition(lexer);
          }
        }
        throw unexpected(lexer, keywordToken);
      }
      function peekDescription(lexer) {
        return peek(lexer, _lexer.TokenKind.STRING) || peek(lexer, _lexer.TokenKind.BLOCK_STRING);
      }
      function parseDescription(lexer) {
        if (peekDescription(lexer)) {
          return parseStringLiteral(lexer);
        }
      }
      function parseSchemaDefinition(lexer) {
        var start = lexer.token;
        expectKeyword(lexer, "schema");
        var directives = parseDirectives(lexer, true);
        var operationTypes = many(lexer, _lexer.TokenKind.BRACE_L, parseOperationTypeDefinition, _lexer.TokenKind.BRACE_R);
        return {
          kind: _kinds.Kind.SCHEMA_DEFINITION,
          directives,
          operationTypes,
          loc: loc(lexer, start)
        };
      }
      function parseOperationTypeDefinition(lexer) {
        var start = lexer.token;
        var operation = parseOperationType(lexer);
        expect(lexer, _lexer.TokenKind.COLON);
        var type = parseNamedType(lexer);
        return {
          kind: _kinds.Kind.OPERATION_TYPE_DEFINITION,
          operation,
          type,
          loc: loc(lexer, start)
        };
      }
      function parseScalarTypeDefinition(lexer) {
        var start = lexer.token;
        var description = parseDescription(lexer);
        expectKeyword(lexer, "scalar");
        var name = parseName(lexer);
        var directives = parseDirectives(lexer, true);
        return {
          kind: _kinds.Kind.SCALAR_TYPE_DEFINITION,
          description,
          name,
          directives,
          loc: loc(lexer, start)
        };
      }
      function parseObjectTypeDefinition(lexer) {
        var start = lexer.token;
        var description = parseDescription(lexer);
        expectKeyword(lexer, "type");
        var name = parseName(lexer);
        var interfaces = parseImplementsInterfaces(lexer);
        var directives = parseDirectives(lexer, true);
        var fields = parseFieldsDefinition(lexer);
        return {
          kind: _kinds.Kind.OBJECT_TYPE_DEFINITION,
          description,
          name,
          interfaces,
          directives,
          fields,
          loc: loc(lexer, start)
        };
      }
      function parseImplementsInterfaces(lexer) {
        var types = [];
        if (skipKeyword(lexer, "implements")) {
          skip(lexer, _lexer.TokenKind.AMP);
          do {
            types.push(parseNamedType(lexer));
          } while (skip(lexer, _lexer.TokenKind.AMP) || // Legacy support for the SDL?
          lexer.options.allowLegacySDLImplementsInterfaces && peek(lexer, _lexer.TokenKind.NAME));
        }
        return types;
      }
      function parseFieldsDefinition(lexer) {
        if (lexer.options.allowLegacySDLEmptyFields && peek(lexer, _lexer.TokenKind.BRACE_L) && lexer.lookahead().kind === _lexer.TokenKind.BRACE_R) {
          lexer.advance();
          lexer.advance();
          return [];
        }
        return peek(lexer, _lexer.TokenKind.BRACE_L) ? many(lexer, _lexer.TokenKind.BRACE_L, parseFieldDefinition, _lexer.TokenKind.BRACE_R) : [];
      }
      function parseFieldDefinition(lexer) {
        var start = lexer.token;
        var description = parseDescription(lexer);
        var name = parseName(lexer);
        var args = parseArgumentDefs(lexer);
        expect(lexer, _lexer.TokenKind.COLON);
        var type = parseTypeReference(lexer);
        var directives = parseDirectives(lexer, true);
        return {
          kind: _kinds.Kind.FIELD_DEFINITION,
          description,
          name,
          arguments: args,
          type,
          directives,
          loc: loc(lexer, start)
        };
      }
      function parseArgumentDefs(lexer) {
        if (!peek(lexer, _lexer.TokenKind.PAREN_L)) {
          return [];
        }
        return many(lexer, _lexer.TokenKind.PAREN_L, parseInputValueDef, _lexer.TokenKind.PAREN_R);
      }
      function parseInputValueDef(lexer) {
        var start = lexer.token;
        var description = parseDescription(lexer);
        var name = parseName(lexer);
        expect(lexer, _lexer.TokenKind.COLON);
        var type = parseTypeReference(lexer);
        var defaultValue;
        if (skip(lexer, _lexer.TokenKind.EQUALS)) {
          defaultValue = parseConstValue(lexer);
        }
        var directives = parseDirectives(lexer, true);
        return {
          kind: _kinds.Kind.INPUT_VALUE_DEFINITION,
          description,
          name,
          type,
          defaultValue,
          directives,
          loc: loc(lexer, start)
        };
      }
      function parseInterfaceTypeDefinition(lexer) {
        var start = lexer.token;
        var description = parseDescription(lexer);
        expectKeyword(lexer, "interface");
        var name = parseName(lexer);
        var directives = parseDirectives(lexer, true);
        var fields = parseFieldsDefinition(lexer);
        return {
          kind: _kinds.Kind.INTERFACE_TYPE_DEFINITION,
          description,
          name,
          directives,
          fields,
          loc: loc(lexer, start)
        };
      }
      function parseUnionTypeDefinition(lexer) {
        var start = lexer.token;
        var description = parseDescription(lexer);
        expectKeyword(lexer, "union");
        var name = parseName(lexer);
        var directives = parseDirectives(lexer, true);
        var types = parseUnionMemberTypes(lexer);
        return {
          kind: _kinds.Kind.UNION_TYPE_DEFINITION,
          description,
          name,
          directives,
          types,
          loc: loc(lexer, start)
        };
      }
      function parseUnionMemberTypes(lexer) {
        var types = [];
        if (skip(lexer, _lexer.TokenKind.EQUALS)) {
          skip(lexer, _lexer.TokenKind.PIPE);
          do {
            types.push(parseNamedType(lexer));
          } while (skip(lexer, _lexer.TokenKind.PIPE));
        }
        return types;
      }
      function parseEnumTypeDefinition(lexer) {
        var start = lexer.token;
        var description = parseDescription(lexer);
        expectKeyword(lexer, "enum");
        var name = parseName(lexer);
        var directives = parseDirectives(lexer, true);
        var values = parseEnumValuesDefinition(lexer);
        return {
          kind: _kinds.Kind.ENUM_TYPE_DEFINITION,
          description,
          name,
          directives,
          values,
          loc: loc(lexer, start)
        };
      }
      function parseEnumValuesDefinition(lexer) {
        return peek(lexer, _lexer.TokenKind.BRACE_L) ? many(lexer, _lexer.TokenKind.BRACE_L, parseEnumValueDefinition, _lexer.TokenKind.BRACE_R) : [];
      }
      function parseEnumValueDefinition(lexer) {
        var start = lexer.token;
        var description = parseDescription(lexer);
        var name = parseName(lexer);
        var directives = parseDirectives(lexer, true);
        return {
          kind: _kinds.Kind.ENUM_VALUE_DEFINITION,
          description,
          name,
          directives,
          loc: loc(lexer, start)
        };
      }
      function parseInputObjectTypeDefinition(lexer) {
        var start = lexer.token;
        var description = parseDescription(lexer);
        expectKeyword(lexer, "input");
        var name = parseName(lexer);
        var directives = parseDirectives(lexer, true);
        var fields = parseInputFieldsDefinition(lexer);
        return {
          kind: _kinds.Kind.INPUT_OBJECT_TYPE_DEFINITION,
          description,
          name,
          directives,
          fields,
          loc: loc(lexer, start)
        };
      }
      function parseInputFieldsDefinition(lexer) {
        return peek(lexer, _lexer.TokenKind.BRACE_L) ? many(lexer, _lexer.TokenKind.BRACE_L, parseInputValueDef, _lexer.TokenKind.BRACE_R) : [];
      }
      function parseTypeSystemExtension(lexer) {
        var keywordToken = lexer.lookahead();
        if (keywordToken.kind === _lexer.TokenKind.NAME) {
          switch (keywordToken.value) {
            case "schema":
              return parseSchemaExtension(lexer);
            case "scalar":
              return parseScalarTypeExtension(lexer);
            case "type":
              return parseObjectTypeExtension(lexer);
            case "interface":
              return parseInterfaceTypeExtension(lexer);
            case "union":
              return parseUnionTypeExtension(lexer);
            case "enum":
              return parseEnumTypeExtension(lexer);
            case "input":
              return parseInputObjectTypeExtension(lexer);
          }
        }
        throw unexpected(lexer, keywordToken);
      }
      function parseSchemaExtension(lexer) {
        var start = lexer.token;
        expectKeyword(lexer, "extend");
        expectKeyword(lexer, "schema");
        var directives = parseDirectives(lexer, true);
        var operationTypes = peek(lexer, _lexer.TokenKind.BRACE_L) ? many(lexer, _lexer.TokenKind.BRACE_L, parseOperationTypeDefinition, _lexer.TokenKind.BRACE_R) : [];
        if (directives.length === 0 && operationTypes.length === 0) {
          throw unexpected(lexer);
        }
        return {
          kind: _kinds.Kind.SCHEMA_EXTENSION,
          directives,
          operationTypes,
          loc: loc(lexer, start)
        };
      }
      function parseScalarTypeExtension(lexer) {
        var start = lexer.token;
        expectKeyword(lexer, "extend");
        expectKeyword(lexer, "scalar");
        var name = parseName(lexer);
        var directives = parseDirectives(lexer, true);
        if (directives.length === 0) {
          throw unexpected(lexer);
        }
        return {
          kind: _kinds.Kind.SCALAR_TYPE_EXTENSION,
          name,
          directives,
          loc: loc(lexer, start)
        };
      }
      function parseObjectTypeExtension(lexer) {
        var start = lexer.token;
        expectKeyword(lexer, "extend");
        expectKeyword(lexer, "type");
        var name = parseName(lexer);
        var interfaces = parseImplementsInterfaces(lexer);
        var directives = parseDirectives(lexer, true);
        var fields = parseFieldsDefinition(lexer);
        if (interfaces.length === 0 && directives.length === 0 && fields.length === 0) {
          throw unexpected(lexer);
        }
        return {
          kind: _kinds.Kind.OBJECT_TYPE_EXTENSION,
          name,
          interfaces,
          directives,
          fields,
          loc: loc(lexer, start)
        };
      }
      function parseInterfaceTypeExtension(lexer) {
        var start = lexer.token;
        expectKeyword(lexer, "extend");
        expectKeyword(lexer, "interface");
        var name = parseName(lexer);
        var directives = parseDirectives(lexer, true);
        var fields = parseFieldsDefinition(lexer);
        if (directives.length === 0 && fields.length === 0) {
          throw unexpected(lexer);
        }
        return {
          kind: _kinds.Kind.INTERFACE_TYPE_EXTENSION,
          name,
          directives,
          fields,
          loc: loc(lexer, start)
        };
      }
      function parseUnionTypeExtension(lexer) {
        var start = lexer.token;
        expectKeyword(lexer, "extend");
        expectKeyword(lexer, "union");
        var name = parseName(lexer);
        var directives = parseDirectives(lexer, true);
        var types = parseUnionMemberTypes(lexer);
        if (directives.length === 0 && types.length === 0) {
          throw unexpected(lexer);
        }
        return {
          kind: _kinds.Kind.UNION_TYPE_EXTENSION,
          name,
          directives,
          types,
          loc: loc(lexer, start)
        };
      }
      function parseEnumTypeExtension(lexer) {
        var start = lexer.token;
        expectKeyword(lexer, "extend");
        expectKeyword(lexer, "enum");
        var name = parseName(lexer);
        var directives = parseDirectives(lexer, true);
        var values = parseEnumValuesDefinition(lexer);
        if (directives.length === 0 && values.length === 0) {
          throw unexpected(lexer);
        }
        return {
          kind: _kinds.Kind.ENUM_TYPE_EXTENSION,
          name,
          directives,
          values,
          loc: loc(lexer, start)
        };
      }
      function parseInputObjectTypeExtension(lexer) {
        var start = lexer.token;
        expectKeyword(lexer, "extend");
        expectKeyword(lexer, "input");
        var name = parseName(lexer);
        var directives = parseDirectives(lexer, true);
        var fields = parseInputFieldsDefinition(lexer);
        if (directives.length === 0 && fields.length === 0) {
          throw unexpected(lexer);
        }
        return {
          kind: _kinds.Kind.INPUT_OBJECT_TYPE_EXTENSION,
          name,
          directives,
          fields,
          loc: loc(lexer, start)
        };
      }
      function parseDirectiveDefinition(lexer) {
        var start = lexer.token;
        var description = parseDescription(lexer);
        expectKeyword(lexer, "directive");
        expect(lexer, _lexer.TokenKind.AT);
        var name = parseName(lexer);
        var args = parseArgumentDefs(lexer);
        expectKeyword(lexer, "on");
        var locations = parseDirectiveLocations(lexer);
        return {
          kind: _kinds.Kind.DIRECTIVE_DEFINITION,
          description,
          name,
          arguments: args,
          locations,
          loc: loc(lexer, start)
        };
      }
      function parseDirectiveLocations(lexer) {
        skip(lexer, _lexer.TokenKind.PIPE);
        var locations = [];
        do {
          locations.push(parseDirectiveLocation(lexer));
        } while (skip(lexer, _lexer.TokenKind.PIPE));
        return locations;
      }
      function parseDirectiveLocation(lexer) {
        var start = lexer.token;
        var name = parseName(lexer);
        if (_directiveLocation.DirectiveLocation.hasOwnProperty(name.value)) {
          return name;
        }
        throw unexpected(lexer, start);
      }
      function loc(lexer, startToken) {
        if (!lexer.options.noLocation) {
          return new Loc(startToken, lexer.lastToken, lexer.source);
        }
      }
      function Loc(startToken, endToken, source) {
        this.start = startToken.start;
        this.end = endToken.end;
        this.startToken = startToken;
        this.endToken = endToken;
        this.source = source;
      }
      (0, _defineToJSON.default)(Loc, function() {
        return {
          start: this.start,
          end: this.end
        };
      });
      function peek(lexer, kind) {
        return lexer.token.kind === kind;
      }
      function skip(lexer, kind) {
        if (lexer.token.kind === kind) {
          lexer.advance();
          return true;
        }
        return false;
      }
      function expect(lexer, kind) {
        var token = lexer.token;
        if (token.kind === kind) {
          lexer.advance();
          return token;
        }
        throw (0, _error.syntaxError)(lexer.source, token.start, "Expected ".concat(kind, ", found ").concat((0, _lexer.getTokenDesc)(token)));
      }
      function skipKeyword(lexer, value) {
        var token = lexer.token;
        if (token.kind === _lexer.TokenKind.NAME && token.value === value) {
          lexer.advance();
          return true;
        }
        return false;
      }
      function expectKeyword(lexer, value) {
        if (!skipKeyword(lexer, value)) {
          throw (0, _error.syntaxError)(lexer.source, lexer.token.start, 'Expected "'.concat(value, '", found ').concat((0, _lexer.getTokenDesc)(lexer.token)));
        }
      }
      function unexpected(lexer, atToken) {
        var token = atToken || lexer.token;
        return (0, _error.syntaxError)(lexer.source, token.start, "Unexpected ".concat((0, _lexer.getTokenDesc)(token)));
      }
      function any(lexer, openKind, parseFn, closeKind) {
        expect(lexer, openKind);
        var nodes = [];
        while (!skip(lexer, closeKind)) {
          nodes.push(parseFn(lexer));
        }
        return nodes;
      }
      function many(lexer, openKind, parseFn, closeKind) {
        expect(lexer, openKind);
        var nodes = [parseFn(lexer)];
        while (!skip(lexer, closeKind)) {
          nodes.push(parseFn(lexer));
        }
        return nodes;
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/typeFromAST.js
  var require_typeFromAST = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/typeFromAST.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.typeFromAST = typeFromAST;
      var _kinds = require_kinds();
      var _definition = require_definition();
      function typeFromAST(schema2, typeNode) {
        var innerType;
        if (typeNode.kind === _kinds.Kind.LIST_TYPE) {
          innerType = typeFromAST(schema2, typeNode.type);
          return innerType && (0, _definition.GraphQLList)(innerType);
        }
        if (typeNode.kind === _kinds.Kind.NON_NULL_TYPE) {
          innerType = typeFromAST(schema2, typeNode.type);
          return innerType && (0, _definition.GraphQLNonNull)(innerType);
        }
        if (typeNode.kind === _kinds.Kind.NAMED_TYPE) {
          return schema2.getType(typeNode.name.value);
        }
        throw new Error("Unexpected type kind: ".concat(typeNode.kind, "."));
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/TypeInfo.js
  var require_TypeInfo = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/TypeInfo.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.TypeInfo = void 0;
      var _find = _interopRequireDefault(require_find());
      var _kinds = require_kinds();
      var _definition = require_definition();
      var _introspection = require_introspection();
      var _typeFromAST = require_typeFromAST();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      var TypeInfo = /* @__PURE__ */ function() {
        function TypeInfo2(schema2, getFieldDefFn, initialType) {
          this._schema = schema2;
          this._typeStack = [];
          this._parentTypeStack = [];
          this._inputTypeStack = [];
          this._fieldDefStack = [];
          this._defaultValueStack = [];
          this._directive = null;
          this._argument = null;
          this._enumValue = null;
          this._getFieldDef = getFieldDefFn || getFieldDef;
          if (initialType) {
            if ((0, _definition.isInputType)(initialType)) {
              this._inputTypeStack.push(initialType);
            }
            if ((0, _definition.isCompositeType)(initialType)) {
              this._parentTypeStack.push(initialType);
            }
            if ((0, _definition.isOutputType)(initialType)) {
              this._typeStack.push(initialType);
            }
          }
        }
        var _proto = TypeInfo2.prototype;
        _proto.getType = function getType() {
          if (this._typeStack.length > 0) {
            return this._typeStack[this._typeStack.length - 1];
          }
        };
        _proto.getParentType = function getParentType() {
          if (this._parentTypeStack.length > 0) {
            return this._parentTypeStack[this._parentTypeStack.length - 1];
          }
        };
        _proto.getInputType = function getInputType() {
          if (this._inputTypeStack.length > 0) {
            return this._inputTypeStack[this._inputTypeStack.length - 1];
          }
        };
        _proto.getParentInputType = function getParentInputType() {
          if (this._inputTypeStack.length > 1) {
            return this._inputTypeStack[this._inputTypeStack.length - 2];
          }
        };
        _proto.getFieldDef = function getFieldDef2() {
          if (this._fieldDefStack.length > 0) {
            return this._fieldDefStack[this._fieldDefStack.length - 1];
          }
        };
        _proto.getDefaultValue = function getDefaultValue() {
          if (this._defaultValueStack.length > 0) {
            return this._defaultValueStack[this._defaultValueStack.length - 1];
          }
        };
        _proto.getDirective = function getDirective() {
          return this._directive;
        };
        _proto.getArgument = function getArgument() {
          return this._argument;
        };
        _proto.getEnumValue = function getEnumValue() {
          return this._enumValue;
        };
        _proto.enter = function enter(node) {
          var schema2 = this._schema;
          switch (node.kind) {
            case _kinds.Kind.SELECTION_SET:
              var namedType = (0, _definition.getNamedType)(this.getType());
              this._parentTypeStack.push((0, _definition.isCompositeType)(namedType) ? namedType : void 0);
              break;
            case _kinds.Kind.FIELD:
              var parentType = this.getParentType();
              var fieldDef;
              var fieldType;
              if (parentType) {
                fieldDef = this._getFieldDef(schema2, parentType, node);
                if (fieldDef) {
                  fieldType = fieldDef.type;
                }
              }
              this._fieldDefStack.push(fieldDef);
              this._typeStack.push((0, _definition.isOutputType)(fieldType) ? fieldType : void 0);
              break;
            case _kinds.Kind.DIRECTIVE:
              this._directive = schema2.getDirective(node.name.value);
              break;
            case _kinds.Kind.OPERATION_DEFINITION:
              var type;
              if (node.operation === "query") {
                type = schema2.getQueryType();
              } else if (node.operation === "mutation") {
                type = schema2.getMutationType();
              } else if (node.operation === "subscription") {
                type = schema2.getSubscriptionType();
              }
              this._typeStack.push((0, _definition.isObjectType)(type) ? type : void 0);
              break;
            case _kinds.Kind.INLINE_FRAGMENT:
            case _kinds.Kind.FRAGMENT_DEFINITION:
              var typeConditionAST = node.typeCondition;
              var outputType = typeConditionAST ? (0, _typeFromAST.typeFromAST)(schema2, typeConditionAST) : (0, _definition.getNamedType)(this.getType());
              this._typeStack.push((0, _definition.isOutputType)(outputType) ? outputType : void 0);
              break;
            case _kinds.Kind.VARIABLE_DEFINITION:
              var inputType = (0, _typeFromAST.typeFromAST)(schema2, node.type);
              this._inputTypeStack.push((0, _definition.isInputType)(inputType) ? inputType : void 0);
              break;
            case _kinds.Kind.ARGUMENT:
              var argDef;
              var argType;
              var fieldOrDirective = this.getDirective() || this.getFieldDef();
              if (fieldOrDirective) {
                argDef = (0, _find.default)(fieldOrDirective.args, function(arg) {
                  return arg.name === node.name.value;
                });
                if (argDef) {
                  argType = argDef.type;
                }
              }
              this._argument = argDef;
              this._defaultValueStack.push(argDef ? argDef.defaultValue : void 0);
              this._inputTypeStack.push((0, _definition.isInputType)(argType) ? argType : void 0);
              break;
            case _kinds.Kind.LIST:
              var listType = (0, _definition.getNullableType)(this.getInputType());
              var itemType = (0, _definition.isListType)(listType) ? listType.ofType : listType;
              this._defaultValueStack.push(void 0);
              this._inputTypeStack.push((0, _definition.isInputType)(itemType) ? itemType : void 0);
              break;
            case _kinds.Kind.OBJECT_FIELD:
              var objectType = (0, _definition.getNamedType)(this.getInputType());
              var inputFieldType;
              var inputField;
              if ((0, _definition.isInputObjectType)(objectType)) {
                inputField = objectType.getFields()[node.name.value];
                if (inputField) {
                  inputFieldType = inputField.type;
                }
              }
              this._defaultValueStack.push(inputField ? inputField.defaultValue : void 0);
              this._inputTypeStack.push((0, _definition.isInputType)(inputFieldType) ? inputFieldType : void 0);
              break;
            case _kinds.Kind.ENUM:
              var enumType = (0, _definition.getNamedType)(this.getInputType());
              var enumValue;
              if ((0, _definition.isEnumType)(enumType)) {
                enumValue = enumType.getValue(node.value);
              }
              this._enumValue = enumValue;
              break;
          }
        };
        _proto.leave = function leave(node) {
          switch (node.kind) {
            case _kinds.Kind.SELECTION_SET:
              this._parentTypeStack.pop();
              break;
            case _kinds.Kind.FIELD:
              this._fieldDefStack.pop();
              this._typeStack.pop();
              break;
            case _kinds.Kind.DIRECTIVE:
              this._directive = null;
              break;
            case _kinds.Kind.OPERATION_DEFINITION:
            case _kinds.Kind.INLINE_FRAGMENT:
            case _kinds.Kind.FRAGMENT_DEFINITION:
              this._typeStack.pop();
              break;
            case _kinds.Kind.VARIABLE_DEFINITION:
              this._inputTypeStack.pop();
              break;
            case _kinds.Kind.ARGUMENT:
              this._argument = null;
              this._defaultValueStack.pop();
              this._inputTypeStack.pop();
              break;
            case _kinds.Kind.LIST:
            case _kinds.Kind.OBJECT_FIELD:
              this._defaultValueStack.pop();
              this._inputTypeStack.pop();
              break;
            case _kinds.Kind.ENUM:
              this._enumValue = null;
              break;
          }
        };
        return TypeInfo2;
      }();
      exports.TypeInfo = TypeInfo;
      function getFieldDef(schema2, parentType, fieldNode) {
        var name = fieldNode.name.value;
        if (name === _introspection.SchemaMetaFieldDef.name && schema2.getQueryType() === parentType) {
          return _introspection.SchemaMetaFieldDef;
        }
        if (name === _introspection.TypeMetaFieldDef.name && schema2.getQueryType() === parentType) {
          return _introspection.TypeMetaFieldDef;
        }
        if (name === _introspection.TypeNameMetaFieldDef.name && (0, _definition.isCompositeType)(parentType)) {
          return _introspection.TypeNameMetaFieldDef;
        }
        if ((0, _definition.isObjectType)(parentType) || (0, _definition.isInterfaceType)(parentType)) {
          return parentType.getFields()[name];
        }
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/language/predicates.js
  var require_predicates = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/language/predicates.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.isDefinitionNode = isDefinitionNode;
      exports.isExecutableDefinitionNode = isExecutableDefinitionNode;
      exports.isSelectionNode = isSelectionNode;
      exports.isValueNode = isValueNode;
      exports.isTypeNode = isTypeNode;
      exports.isTypeSystemDefinitionNode = isTypeSystemDefinitionNode;
      exports.isTypeDefinitionNode = isTypeDefinitionNode;
      exports.isTypeSystemExtensionNode = isTypeSystemExtensionNode;
      exports.isTypeExtensionNode = isTypeExtensionNode;
      var _kinds = require_kinds();
      function isDefinitionNode(node) {
        return isExecutableDefinitionNode(node) || isTypeSystemDefinitionNode(node) || isTypeSystemExtensionNode(node);
      }
      function isExecutableDefinitionNode(node) {
        return node.kind === _kinds.Kind.OPERATION_DEFINITION || node.kind === _kinds.Kind.FRAGMENT_DEFINITION;
      }
      function isSelectionNode(node) {
        return node.kind === _kinds.Kind.FIELD || node.kind === _kinds.Kind.FRAGMENT_SPREAD || node.kind === _kinds.Kind.INLINE_FRAGMENT;
      }
      function isValueNode(node) {
        return node.kind === _kinds.Kind.VARIABLE || node.kind === _kinds.Kind.INT || node.kind === _kinds.Kind.FLOAT || node.kind === _kinds.Kind.STRING || node.kind === _kinds.Kind.BOOLEAN || node.kind === _kinds.Kind.NULL || node.kind === _kinds.Kind.ENUM || node.kind === _kinds.Kind.LIST || node.kind === _kinds.Kind.OBJECT;
      }
      function isTypeNode(node) {
        return node.kind === _kinds.Kind.NAMED_TYPE || node.kind === _kinds.Kind.LIST_TYPE || node.kind === _kinds.Kind.NON_NULL_TYPE;
      }
      function isTypeSystemDefinitionNode(node) {
        return node.kind === _kinds.Kind.SCHEMA_DEFINITION || isTypeDefinitionNode(node) || node.kind === _kinds.Kind.DIRECTIVE_DEFINITION;
      }
      function isTypeDefinitionNode(node) {
        return node.kind === _kinds.Kind.SCALAR_TYPE_DEFINITION || node.kind === _kinds.Kind.OBJECT_TYPE_DEFINITION || node.kind === _kinds.Kind.INTERFACE_TYPE_DEFINITION || node.kind === _kinds.Kind.UNION_TYPE_DEFINITION || node.kind === _kinds.Kind.ENUM_TYPE_DEFINITION || node.kind === _kinds.Kind.INPUT_OBJECT_TYPE_DEFINITION;
      }
      function isTypeSystemExtensionNode(node) {
        return node.kind === _kinds.Kind.SCHEMA_EXTENSION || isTypeExtensionNode(node);
      }
      function isTypeExtensionNode(node) {
        return node.kind === _kinds.Kind.SCALAR_TYPE_EXTENSION || node.kind === _kinds.Kind.OBJECT_TYPE_EXTENSION || node.kind === _kinds.Kind.INTERFACE_TYPE_EXTENSION || node.kind === _kinds.Kind.UNION_TYPE_EXTENSION || node.kind === _kinds.Kind.ENUM_TYPE_EXTENSION || node.kind === _kinds.Kind.INPUT_OBJECT_TYPE_EXTENSION;
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/ExecutableDefinitions.js
  var require_ExecutableDefinitions = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/ExecutableDefinitions.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.nonExecutableDefinitionMessage = nonExecutableDefinitionMessage;
      exports.ExecutableDefinitions = ExecutableDefinitions;
      var _GraphQLError = require_GraphQLError();
      var _kinds = require_kinds();
      var _predicates = require_predicates();
      function nonExecutableDefinitionMessage(defName) {
        return "The ".concat(defName, " definition is not executable.");
      }
      function ExecutableDefinitions(context) {
        return {
          Document: function Document(node) {
            var _iteratorNormalCompletion = true;
            var _didIteratorError = false;
            var _iteratorError = void 0;
            try {
              for (var _iterator = node.definitions[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
                var definition = _step.value;
                if (!(0, _predicates.isExecutableDefinitionNode)(definition)) {
                  context.reportError(new _GraphQLError.GraphQLError(nonExecutableDefinitionMessage(definition.kind === _kinds.Kind.SCHEMA_DEFINITION || definition.kind === _kinds.Kind.SCHEMA_EXTENSION ? "schema" : definition.name.value), [definition]));
                }
              }
            } catch (err) {
              _didIteratorError = true;
              _iteratorError = err;
            } finally {
              try {
                if (!_iteratorNormalCompletion && _iterator.return != null) {
                  _iterator.return();
                }
              } finally {
                if (_didIteratorError) {
                  throw _iteratorError;
                }
              }
            }
            return false;
          }
        };
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/UniqueOperationNames.js
  var require_UniqueOperationNames = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/UniqueOperationNames.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.duplicateOperationNameMessage = duplicateOperationNameMessage;
      exports.UniqueOperationNames = UniqueOperationNames;
      var _GraphQLError = require_GraphQLError();
      function duplicateOperationNameMessage(operationName) {
        return 'There can be only one operation named "'.concat(operationName, '".');
      }
      function UniqueOperationNames(context) {
        var knownOperationNames = /* @__PURE__ */ Object.create(null);
        return {
          OperationDefinition: function OperationDefinition(node) {
            var operationName = node.name;
            if (operationName) {
              if (knownOperationNames[operationName.value]) {
                context.reportError(new _GraphQLError.GraphQLError(duplicateOperationNameMessage(operationName.value), [knownOperationNames[operationName.value], operationName]));
              } else {
                knownOperationNames[operationName.value] = operationName;
              }
            }
            return false;
          },
          FragmentDefinition: function FragmentDefinition() {
            return false;
          }
        };
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/LoneAnonymousOperation.js
  var require_LoneAnonymousOperation = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/LoneAnonymousOperation.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.anonOperationNotAloneMessage = anonOperationNotAloneMessage;
      exports.LoneAnonymousOperation = LoneAnonymousOperation;
      var _GraphQLError = require_GraphQLError();
      var _kinds = require_kinds();
      function anonOperationNotAloneMessage() {
        return "This anonymous operation must be the only defined operation.";
      }
      function LoneAnonymousOperation(context) {
        var operationCount = 0;
        return {
          Document: function Document(node) {
            operationCount = node.definitions.filter(function(definition) {
              return definition.kind === _kinds.Kind.OPERATION_DEFINITION;
            }).length;
          },
          OperationDefinition: function OperationDefinition(node) {
            if (!node.name && operationCount > 1) {
              context.reportError(new _GraphQLError.GraphQLError(anonOperationNotAloneMessage(), [node]));
            }
          }
        };
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/SingleFieldSubscriptions.js
  var require_SingleFieldSubscriptions = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/SingleFieldSubscriptions.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.singleFieldOnlyMessage = singleFieldOnlyMessage;
      exports.SingleFieldSubscriptions = SingleFieldSubscriptions;
      var _GraphQLError = require_GraphQLError();
      function singleFieldOnlyMessage(name) {
        return (name ? 'Subscription "'.concat(name, '" ') : "Anonymous Subscription ") + "must select only one top level field.";
      }
      function SingleFieldSubscriptions(context) {
        return {
          OperationDefinition: function OperationDefinition(node) {
            if (node.operation === "subscription") {
              if (node.selectionSet.selections.length !== 1) {
                context.reportError(new _GraphQLError.GraphQLError(singleFieldOnlyMessage(node.name && node.name.value), node.selectionSet.selections.slice(1)));
              }
            }
          }
        };
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/suggestionList.js
  var require_suggestionList = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/suggestionList.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = suggestionList;
      function suggestionList(input, options) {
        var optionsByDistance = /* @__PURE__ */ Object.create(null);
        var oLength = options.length;
        var inputThreshold = input.length / 2;
        for (var i = 0; i < oLength; i++) {
          var distance = lexicalDistance(input, options[i]);
          var threshold = Math.max(inputThreshold, options[i].length / 2, 1);
          if (distance <= threshold) {
            optionsByDistance[options[i]] = distance;
          }
        }
        return Object.keys(optionsByDistance).sort(function(a, b) {
          return optionsByDistance[a] - optionsByDistance[b];
        });
      }
      function lexicalDistance(aStr, bStr) {
        if (aStr === bStr) {
          return 0;
        }
        var i;
        var j;
        var d = [];
        var a = aStr.toLowerCase();
        var b = bStr.toLowerCase();
        var aLength = a.length;
        var bLength = b.length;
        if (a === b) {
          return 1;
        }
        for (i = 0; i <= aLength; i++) {
          d[i] = [i];
        }
        for (j = 1; j <= bLength; j++) {
          d[0][j] = j;
        }
        for (i = 1; i <= aLength; i++) {
          for (j = 1; j <= bLength; j++) {
            var cost = a[i - 1] === b[j - 1] ? 0 : 1;
            d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
            if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
              d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + cost);
            }
          }
        }
        return d[aLength][bLength];
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/orList.js
  var require_orList = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/orList.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = orList;
      var _invariant = _interopRequireDefault(require_invariant());
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      var MAX_LENGTH = 5;
      function orList(items) {
        !(items.length !== 0) ? (0, _invariant.default)(0) : void 0;
        if (items.length === 1) {
          return items[0];
        }
        if (items.length === 2) {
          return items[0] + " or " + items[1];
        }
        var selected = items.slice(0, MAX_LENGTH);
        var lastItem = selected.pop();
        return selected.join(", ") + ", or " + lastItem;
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/quotedOrList.js
  var require_quotedOrList = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/quotedOrList.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = quotedOrList;
      var _orList = _interopRequireDefault(require_orList());
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function quotedOrList(items) {
        return (0, _orList.default)(items.map(function(item) {
          return '"'.concat(item, '"');
        }));
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/KnownTypeNames.js
  var require_KnownTypeNames = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/KnownTypeNames.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.unknownTypeMessage = unknownTypeMessage;
      exports.KnownTypeNames = KnownTypeNames;
      var _GraphQLError = require_GraphQLError();
      var _suggestionList = _interopRequireDefault(require_suggestionList());
      var _quotedOrList = _interopRequireDefault(require_quotedOrList());
      var _predicates = require_predicates();
      var _scalars = require_scalars();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function unknownTypeMessage(typeName, suggestedTypes) {
        var message = 'Unknown type "'.concat(typeName, '".');
        if (suggestedTypes.length) {
          message += " Did you mean ".concat((0, _quotedOrList.default)(suggestedTypes), "?");
        }
        return message;
      }
      function KnownTypeNames(context) {
        var schema2 = context.getSchema();
        var existingTypesMap = schema2 ? schema2.getTypeMap() : /* @__PURE__ */ Object.create(null);
        var definedTypes = /* @__PURE__ */ Object.create(null);
        var _iteratorNormalCompletion = true;
        var _didIteratorError = false;
        var _iteratorError = void 0;
        try {
          for (var _iterator = context.getDocument().definitions[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
            var def = _step.value;
            if ((0, _predicates.isTypeDefinitionNode)(def)) {
              definedTypes[def.name.value] = true;
            }
          }
        } catch (err) {
          _didIteratorError = true;
          _iteratorError = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
              _iterator.return();
            }
          } finally {
            if (_didIteratorError) {
              throw _iteratorError;
            }
          }
        }
        var typeNames = Object.keys(existingTypesMap).concat(Object.keys(definedTypes));
        return {
          NamedType: function NamedType(node, _1, parent, _2, ancestors) {
            var typeName = node.name.value;
            if (!existingTypesMap[typeName] && !definedTypes[typeName]) {
              var definitionNode = ancestors[2] || parent;
              var isSDL = isSDLNode(definitionNode);
              if (isSDL && isSpecifiedScalarName(typeName)) {
                return;
              }
              var suggestedTypes = (0, _suggestionList.default)(typeName, isSDL ? specifiedScalarsNames.concat(typeNames) : typeNames);
              context.reportError(new _GraphQLError.GraphQLError(unknownTypeMessage(typeName, suggestedTypes), node));
            }
          }
        };
      }
      var specifiedScalarsNames = _scalars.specifiedScalarTypes.map(function(type) {
        return type.name;
      });
      function isSpecifiedScalarName(typeName) {
        return specifiedScalarsNames.indexOf(typeName) !== -1;
      }
      function isSDLNode(value) {
        return Boolean(value && !Array.isArray(value) && ((0, _predicates.isTypeSystemDefinitionNode)(value) || (0, _predicates.isTypeSystemExtensionNode)(value)));
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/FragmentsOnCompositeTypes.js
  var require_FragmentsOnCompositeTypes = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/FragmentsOnCompositeTypes.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.inlineFragmentOnNonCompositeErrorMessage = inlineFragmentOnNonCompositeErrorMessage;
      exports.fragmentOnNonCompositeErrorMessage = fragmentOnNonCompositeErrorMessage;
      exports.FragmentsOnCompositeTypes = FragmentsOnCompositeTypes;
      var _GraphQLError = require_GraphQLError();
      var _printer = require_printer();
      var _definition = require_definition();
      var _typeFromAST = require_typeFromAST();
      function inlineFragmentOnNonCompositeErrorMessage(type) {
        return 'Fragment cannot condition on non composite type "'.concat(type, '".');
      }
      function fragmentOnNonCompositeErrorMessage(fragName, type) {
        return 'Fragment "'.concat(fragName, '" cannot condition on non composite ') + 'type "'.concat(type, '".');
      }
      function FragmentsOnCompositeTypes(context) {
        return {
          InlineFragment: function InlineFragment(node) {
            var typeCondition = node.typeCondition;
            if (typeCondition) {
              var type = (0, _typeFromAST.typeFromAST)(context.getSchema(), typeCondition);
              if (type && !(0, _definition.isCompositeType)(type)) {
                context.reportError(new _GraphQLError.GraphQLError(inlineFragmentOnNonCompositeErrorMessage((0, _printer.print)(typeCondition)), [typeCondition]));
              }
            }
          },
          FragmentDefinition: function FragmentDefinition(node) {
            var type = (0, _typeFromAST.typeFromAST)(context.getSchema(), node.typeCondition);
            if (type && !(0, _definition.isCompositeType)(type)) {
              context.reportError(new _GraphQLError.GraphQLError(fragmentOnNonCompositeErrorMessage(node.name.value, (0, _printer.print)(node.typeCondition)), [node.typeCondition]));
            }
          }
        };
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/VariablesAreInputTypes.js
  var require_VariablesAreInputTypes = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/VariablesAreInputTypes.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.nonInputTypeOnVarMessage = nonInputTypeOnVarMessage;
      exports.VariablesAreInputTypes = VariablesAreInputTypes;
      var _GraphQLError = require_GraphQLError();
      var _printer = require_printer();
      var _definition = require_definition();
      var _typeFromAST = require_typeFromAST();
      function nonInputTypeOnVarMessage(variableName, typeName) {
        return 'Variable "$'.concat(variableName, '" cannot be non-input type "').concat(typeName, '".');
      }
      function VariablesAreInputTypes(context) {
        return {
          VariableDefinition: function VariableDefinition(node) {
            var type = (0, _typeFromAST.typeFromAST)(context.getSchema(), node.type);
            if (type && !(0, _definition.isInputType)(type)) {
              var variableName = node.variable.name.value;
              context.reportError(new _GraphQLError.GraphQLError(nonInputTypeOnVarMessage(variableName, (0, _printer.print)(node.type)), [node.type]));
            }
          }
        };
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/ScalarLeafs.js
  var require_ScalarLeafs = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/ScalarLeafs.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.noSubselectionAllowedMessage = noSubselectionAllowedMessage;
      exports.requiredSubselectionMessage = requiredSubselectionMessage;
      exports.ScalarLeafs = ScalarLeafs;
      var _inspect = _interopRequireDefault(require_inspect());
      var _GraphQLError = require_GraphQLError();
      var _definition = require_definition();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function noSubselectionAllowedMessage(fieldName, type) {
        return 'Field "'.concat(fieldName, '" must not have a selection since ') + 'type "'.concat(type, '" has no subfields.');
      }
      function requiredSubselectionMessage(fieldName, type) {
        return 'Field "'.concat(fieldName, '" of type "').concat(type, '" must have a ') + 'selection of subfields. Did you mean "'.concat(fieldName, ' { ... }"?');
      }
      function ScalarLeafs(context) {
        return {
          Field: function Field(node) {
            var type = context.getType();
            var selectionSet = node.selectionSet;
            if (type) {
              if ((0, _definition.isLeafType)((0, _definition.getNamedType)(type))) {
                if (selectionSet) {
                  context.reportError(new _GraphQLError.GraphQLError(noSubselectionAllowedMessage(node.name.value, (0, _inspect.default)(type)), [selectionSet]));
                }
              } else if (!selectionSet) {
                context.reportError(new _GraphQLError.GraphQLError(requiredSubselectionMessage(node.name.value, (0, _inspect.default)(type)), [node]));
              }
            }
          }
        };
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/FieldsOnCorrectType.js
  var require_FieldsOnCorrectType = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/FieldsOnCorrectType.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.undefinedFieldMessage = undefinedFieldMessage;
      exports.FieldsOnCorrectType = FieldsOnCorrectType;
      var _GraphQLError = require_GraphQLError();
      var _suggestionList = _interopRequireDefault(require_suggestionList());
      var _quotedOrList = _interopRequireDefault(require_quotedOrList());
      var _definition = require_definition();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function undefinedFieldMessage(fieldName, type, suggestedTypeNames, suggestedFieldNames) {
        var message = 'Cannot query field "'.concat(fieldName, '" on type "').concat(type, '".');
        if (suggestedTypeNames.length !== 0) {
          var suggestions = (0, _quotedOrList.default)(suggestedTypeNames);
          message += " Did you mean to use an inline fragment on ".concat(suggestions, "?");
        } else if (suggestedFieldNames.length !== 0) {
          message += " Did you mean ".concat((0, _quotedOrList.default)(suggestedFieldNames), "?");
        }
        return message;
      }
      function FieldsOnCorrectType(context) {
        return {
          Field: function Field(node) {
            var type = context.getParentType();
            if (type) {
              var fieldDef = context.getFieldDef();
              if (!fieldDef) {
                var schema2 = context.getSchema();
                var fieldName = node.name.value;
                var suggestedTypeNames = getSuggestedTypeNames(schema2, type, fieldName);
                var suggestedFieldNames = suggestedTypeNames.length !== 0 ? [] : getSuggestedFieldNames(schema2, type, fieldName);
                context.reportError(new _GraphQLError.GraphQLError(undefinedFieldMessage(fieldName, type.name, suggestedTypeNames, suggestedFieldNames), [node]));
              }
            }
          }
        };
      }
      function getSuggestedTypeNames(schema2, type, fieldName) {
        if ((0, _definition.isAbstractType)(type)) {
          var suggestedObjectTypes = [];
          var interfaceUsageCount = /* @__PURE__ */ Object.create(null);
          var _iteratorNormalCompletion = true;
          var _didIteratorError = false;
          var _iteratorError = void 0;
          try {
            for (var _iterator = schema2.getPossibleTypes(type)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
              var possibleType = _step.value;
              if (!possibleType.getFields()[fieldName]) {
                continue;
              }
              suggestedObjectTypes.push(possibleType.name);
              var _iteratorNormalCompletion2 = true;
              var _didIteratorError2 = false;
              var _iteratorError2 = void 0;
              try {
                for (var _iterator2 = possibleType.getInterfaces()[Symbol.iterator](), _step2; !(_iteratorNormalCompletion2 = (_step2 = _iterator2.next()).done); _iteratorNormalCompletion2 = true) {
                  var possibleInterface = _step2.value;
                  if (!possibleInterface.getFields()[fieldName]) {
                    continue;
                  }
                  interfaceUsageCount[possibleInterface.name] = (interfaceUsageCount[possibleInterface.name] || 0) + 1;
                }
              } catch (err) {
                _didIteratorError2 = true;
                _iteratorError2 = err;
              } finally {
                try {
                  if (!_iteratorNormalCompletion2 && _iterator2.return != null) {
                    _iterator2.return();
                  }
                } finally {
                  if (_didIteratorError2) {
                    throw _iteratorError2;
                  }
                }
              }
            }
          } catch (err) {
            _didIteratorError = true;
            _iteratorError = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
              }
            } finally {
              if (_didIteratorError) {
                throw _iteratorError;
              }
            }
          }
          var suggestedInterfaceTypes = Object.keys(interfaceUsageCount).sort(function(a, b) {
            return interfaceUsageCount[b] - interfaceUsageCount[a];
          });
          return suggestedInterfaceTypes.concat(suggestedObjectTypes);
        }
        return [];
      }
      function getSuggestedFieldNames(schema2, type, fieldName) {
        if ((0, _definition.isObjectType)(type) || (0, _definition.isInterfaceType)(type)) {
          var possibleFieldNames = Object.keys(type.getFields());
          return (0, _suggestionList.default)(fieldName, possibleFieldNames);
        }
        return [];
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/UniqueFragmentNames.js
  var require_UniqueFragmentNames = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/UniqueFragmentNames.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.duplicateFragmentNameMessage = duplicateFragmentNameMessage;
      exports.UniqueFragmentNames = UniqueFragmentNames;
      var _GraphQLError = require_GraphQLError();
      function duplicateFragmentNameMessage(fragName) {
        return 'There can be only one fragment named "'.concat(fragName, '".');
      }
      function UniqueFragmentNames(context) {
        var knownFragmentNames = /* @__PURE__ */ Object.create(null);
        return {
          OperationDefinition: function OperationDefinition() {
            return false;
          },
          FragmentDefinition: function FragmentDefinition(node) {
            var fragmentName = node.name.value;
            if (knownFragmentNames[fragmentName]) {
              context.reportError(new _GraphQLError.GraphQLError(duplicateFragmentNameMessage(fragmentName), [knownFragmentNames[fragmentName], node.name]));
            } else {
              knownFragmentNames[fragmentName] = node.name;
            }
            return false;
          }
        };
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/KnownFragmentNames.js
  var require_KnownFragmentNames = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/KnownFragmentNames.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.unknownFragmentMessage = unknownFragmentMessage;
      exports.KnownFragmentNames = KnownFragmentNames;
      var _GraphQLError = require_GraphQLError();
      function unknownFragmentMessage(fragName) {
        return 'Unknown fragment "'.concat(fragName, '".');
      }
      function KnownFragmentNames(context) {
        return {
          FragmentSpread: function FragmentSpread(node) {
            var fragmentName = node.name.value;
            var fragment = context.getFragment(fragmentName);
            if (!fragment) {
              context.reportError(new _GraphQLError.GraphQLError(unknownFragmentMessage(fragmentName), [node.name]));
            }
          }
        };
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/NoUnusedFragments.js
  var require_NoUnusedFragments = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/NoUnusedFragments.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.unusedFragMessage = unusedFragMessage;
      exports.NoUnusedFragments = NoUnusedFragments;
      var _GraphQLError = require_GraphQLError();
      function unusedFragMessage(fragName) {
        return 'Fragment "'.concat(fragName, '" is never used.');
      }
      function NoUnusedFragments(context) {
        var operationDefs = [];
        var fragmentDefs = [];
        return {
          OperationDefinition: function OperationDefinition(node) {
            operationDefs.push(node);
            return false;
          },
          FragmentDefinition: function FragmentDefinition(node) {
            fragmentDefs.push(node);
            return false;
          },
          Document: {
            leave: function leave() {
              var fragmentNameUsed = /* @__PURE__ */ Object.create(null);
              for (var _i = 0; _i < operationDefs.length; _i++) {
                var operation = operationDefs[_i];
                var _iteratorNormalCompletion = true;
                var _didIteratorError = false;
                var _iteratorError = void 0;
                try {
                  for (var _iterator = context.getRecursivelyReferencedFragments(operation)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
                    var fragment = _step.value;
                    fragmentNameUsed[fragment.name.value] = true;
                  }
                } catch (err) {
                  _didIteratorError = true;
                  _iteratorError = err;
                } finally {
                  try {
                    if (!_iteratorNormalCompletion && _iterator.return != null) {
                      _iterator.return();
                    }
                  } finally {
                    if (_didIteratorError) {
                      throw _iteratorError;
                    }
                  }
                }
              }
              for (var _i2 = 0; _i2 < fragmentDefs.length; _i2++) {
                var fragmentDef = fragmentDefs[_i2];
                var fragName = fragmentDef.name.value;
                if (fragmentNameUsed[fragName] !== true) {
                  context.reportError(new _GraphQLError.GraphQLError(unusedFragMessage(fragName), [fragmentDef]));
                }
              }
            }
          }
        };
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/PossibleFragmentSpreads.js
  var require_PossibleFragmentSpreads = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/PossibleFragmentSpreads.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.typeIncompatibleSpreadMessage = typeIncompatibleSpreadMessage;
      exports.typeIncompatibleAnonSpreadMessage = typeIncompatibleAnonSpreadMessage;
      exports.PossibleFragmentSpreads = PossibleFragmentSpreads;
      var _inspect = _interopRequireDefault(require_inspect());
      var _GraphQLError = require_GraphQLError();
      var _typeComparators = require_typeComparators();
      var _typeFromAST = require_typeFromAST();
      var _definition = require_definition();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function typeIncompatibleSpreadMessage(fragName, parentType, fragType) {
        return 'Fragment "'.concat(fragName, '" cannot be spread here as objects of ') + 'type "'.concat(parentType, '" can never be of type "').concat(fragType, '".');
      }
      function typeIncompatibleAnonSpreadMessage(parentType, fragType) {
        return "Fragment cannot be spread here as objects of " + 'type "'.concat(parentType, '" can never be of type "').concat(fragType, '".');
      }
      function PossibleFragmentSpreads(context) {
        return {
          InlineFragment: function InlineFragment(node) {
            var fragType = context.getType();
            var parentType = context.getParentType();
            if ((0, _definition.isCompositeType)(fragType) && (0, _definition.isCompositeType)(parentType) && !(0, _typeComparators.doTypesOverlap)(context.getSchema(), fragType, parentType)) {
              context.reportError(new _GraphQLError.GraphQLError(typeIncompatibleAnonSpreadMessage((0, _inspect.default)(parentType), (0, _inspect.default)(fragType)), [node]));
            }
          },
          FragmentSpread: function FragmentSpread(node) {
            var fragName = node.name.value;
            var fragType = getFragmentType(context, fragName);
            var parentType = context.getParentType();
            if (fragType && parentType && !(0, _typeComparators.doTypesOverlap)(context.getSchema(), fragType, parentType)) {
              context.reportError(new _GraphQLError.GraphQLError(typeIncompatibleSpreadMessage(fragName, (0, _inspect.default)(parentType), (0, _inspect.default)(fragType)), [node]));
            }
          }
        };
      }
      function getFragmentType(context, name) {
        var frag = context.getFragment(name);
        if (frag) {
          var type = (0, _typeFromAST.typeFromAST)(context.getSchema(), frag.typeCondition);
          if ((0, _definition.isCompositeType)(type)) {
            return type;
          }
        }
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/NoFragmentCycles.js
  var require_NoFragmentCycles = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/NoFragmentCycles.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.cycleErrorMessage = cycleErrorMessage;
      exports.NoFragmentCycles = NoFragmentCycles;
      var _GraphQLError = require_GraphQLError();
      function cycleErrorMessage(fragName, spreadNames) {
        var via = spreadNames.length ? " via " + spreadNames.join(", ") : "";
        return 'Cannot spread fragment "'.concat(fragName, '" within itself').concat(via, ".");
      }
      function NoFragmentCycles(context) {
        var visitedFrags = /* @__PURE__ */ Object.create(null);
        var spreadPath = [];
        var spreadPathIndexByName = /* @__PURE__ */ Object.create(null);
        return {
          OperationDefinition: function OperationDefinition() {
            return false;
          },
          FragmentDefinition: function FragmentDefinition(node) {
            detectCycleRecursive(node);
            return false;
          }
        };
        function detectCycleRecursive(fragment) {
          if (visitedFrags[fragment.name.value]) {
            return;
          }
          var fragmentName = fragment.name.value;
          visitedFrags[fragmentName] = true;
          var spreadNodes = context.getFragmentSpreads(fragment.selectionSet);
          if (spreadNodes.length === 0) {
            return;
          }
          spreadPathIndexByName[fragmentName] = spreadPath.length;
          for (var i = 0; i < spreadNodes.length; i++) {
            var spreadNode = spreadNodes[i];
            var spreadName = spreadNode.name.value;
            var cycleIndex = spreadPathIndexByName[spreadName];
            spreadPath.push(spreadNode);
            if (cycleIndex === void 0) {
              var spreadFragment = context.getFragment(spreadName);
              if (spreadFragment) {
                detectCycleRecursive(spreadFragment);
              }
            } else {
              var cyclePath = spreadPath.slice(cycleIndex);
              var fragmentNames = cyclePath.slice(0, -1).map(function(s) {
                return s.name.value;
              });
              context.reportError(new _GraphQLError.GraphQLError(cycleErrorMessage(spreadName, fragmentNames), cyclePath));
            }
            spreadPath.pop();
          }
          spreadPathIndexByName[fragmentName] = void 0;
        }
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/UniqueVariableNames.js
  var require_UniqueVariableNames = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/UniqueVariableNames.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.duplicateVariableMessage = duplicateVariableMessage;
      exports.UniqueVariableNames = UniqueVariableNames;
      var _GraphQLError = require_GraphQLError();
      function duplicateVariableMessage(variableName) {
        return 'There can be only one variable named "'.concat(variableName, '".');
      }
      function UniqueVariableNames(context) {
        var knownVariableNames = /* @__PURE__ */ Object.create(null);
        return {
          OperationDefinition: function OperationDefinition() {
            knownVariableNames = /* @__PURE__ */ Object.create(null);
          },
          VariableDefinition: function VariableDefinition(node) {
            var variableName = node.variable.name.value;
            if (knownVariableNames[variableName]) {
              context.reportError(new _GraphQLError.GraphQLError(duplicateVariableMessage(variableName), [knownVariableNames[variableName], node.variable.name]));
            } else {
              knownVariableNames[variableName] = node.variable.name;
            }
          }
        };
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/NoUndefinedVariables.js
  var require_NoUndefinedVariables = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/NoUndefinedVariables.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.undefinedVarMessage = undefinedVarMessage;
      exports.NoUndefinedVariables = NoUndefinedVariables;
      var _GraphQLError = require_GraphQLError();
      function undefinedVarMessage(varName, opName) {
        return opName ? 'Variable "$'.concat(varName, '" is not defined by operation "').concat(opName, '".') : 'Variable "$'.concat(varName, '" is not defined.');
      }
      function NoUndefinedVariables(context) {
        var variableNameDefined = /* @__PURE__ */ Object.create(null);
        return {
          OperationDefinition: {
            enter: function enter() {
              variableNameDefined = /* @__PURE__ */ Object.create(null);
            },
            leave: function leave(operation) {
              var usages = context.getRecursiveVariableUsages(operation);
              var _iteratorNormalCompletion = true;
              var _didIteratorError = false;
              var _iteratorError = void 0;
              try {
                for (var _iterator = usages[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
                  var _ref2 = _step.value;
                  var node = _ref2.node;
                  var varName = node.name.value;
                  if (variableNameDefined[varName] !== true) {
                    context.reportError(new _GraphQLError.GraphQLError(undefinedVarMessage(varName, operation.name && operation.name.value), [node, operation]));
                  }
                }
              } catch (err) {
                _didIteratorError = true;
                _iteratorError = err;
              } finally {
                try {
                  if (!_iteratorNormalCompletion && _iterator.return != null) {
                    _iterator.return();
                  }
                } finally {
                  if (_didIteratorError) {
                    throw _iteratorError;
                  }
                }
              }
            }
          },
          VariableDefinition: function VariableDefinition(node) {
            variableNameDefined[node.variable.name.value] = true;
          }
        };
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/NoUnusedVariables.js
  var require_NoUnusedVariables = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/NoUnusedVariables.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.unusedVariableMessage = unusedVariableMessage;
      exports.NoUnusedVariables = NoUnusedVariables;
      var _GraphQLError = require_GraphQLError();
      function unusedVariableMessage(varName, opName) {
        return opName ? 'Variable "$'.concat(varName, '" is never used in operation "').concat(opName, '".') : 'Variable "$'.concat(varName, '" is never used.');
      }
      function NoUnusedVariables(context) {
        var variableDefs = [];
        return {
          OperationDefinition: {
            enter: function enter() {
              variableDefs = [];
            },
            leave: function leave(operation) {
              var variableNameUsed = /* @__PURE__ */ Object.create(null);
              var usages = context.getRecursiveVariableUsages(operation);
              var opName = operation.name ? operation.name.value : null;
              var _iteratorNormalCompletion = true;
              var _didIteratorError = false;
              var _iteratorError = void 0;
              try {
                for (var _iterator = usages[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
                  var _ref2 = _step.value;
                  var node = _ref2.node;
                  variableNameUsed[node.name.value] = true;
                }
              } catch (err) {
                _didIteratorError = true;
                _iteratorError = err;
              } finally {
                try {
                  if (!_iteratorNormalCompletion && _iterator.return != null) {
                    _iterator.return();
                  }
                } finally {
                  if (_didIteratorError) {
                    throw _iteratorError;
                  }
                }
              }
              for (var _i = 0; _i < variableDefs.length; _i++) {
                var variableDef = variableDefs[_i];
                var variableName = variableDef.variable.name.value;
                if (variableNameUsed[variableName] !== true) {
                  context.reportError(new _GraphQLError.GraphQLError(unusedVariableMessage(variableName, opName), [variableDef]));
                }
              }
            }
          },
          VariableDefinition: function VariableDefinition(def) {
            variableDefs.push(def);
          }
        };
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/KnownDirectives.js
  var require_KnownDirectives = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/KnownDirectives.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.unknownDirectiveMessage = unknownDirectiveMessage;
      exports.misplacedDirectiveMessage = misplacedDirectiveMessage;
      exports.KnownDirectives = KnownDirectives;
      var _GraphQLError = require_GraphQLError();
      var _kinds = require_kinds();
      var _directiveLocation = require_directiveLocation();
      var _directives = require_directives();
      function unknownDirectiveMessage(directiveName) {
        return 'Unknown directive "'.concat(directiveName, '".');
      }
      function misplacedDirectiveMessage(directiveName, location) {
        return 'Directive "'.concat(directiveName, '" may not be used on ').concat(location, ".");
      }
      function KnownDirectives(context) {
        var locationsMap = /* @__PURE__ */ Object.create(null);
        var schema2 = context.getSchema();
        var definedDirectives = schema2 ? schema2.getDirectives() : _directives.specifiedDirectives;
        var _iteratorNormalCompletion = true;
        var _didIteratorError = false;
        var _iteratorError = void 0;
        try {
          for (var _iterator = definedDirectives[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
            var directive = _step.value;
            locationsMap[directive.name] = directive.locations;
          }
        } catch (err) {
          _didIteratorError = true;
          _iteratorError = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
              _iterator.return();
            }
          } finally {
            if (_didIteratorError) {
              throw _iteratorError;
            }
          }
        }
        var astDefinitions = context.getDocument().definitions;
        var _iteratorNormalCompletion2 = true;
        var _didIteratorError2 = false;
        var _iteratorError2 = void 0;
        try {
          for (var _iterator2 = astDefinitions[Symbol.iterator](), _step2; !(_iteratorNormalCompletion2 = (_step2 = _iterator2.next()).done); _iteratorNormalCompletion2 = true) {
            var def = _step2.value;
            if (def.kind === _kinds.Kind.DIRECTIVE_DEFINITION) {
              locationsMap[def.name.value] = def.locations.map(function(name) {
                return name.value;
              });
            }
          }
        } catch (err) {
          _didIteratorError2 = true;
          _iteratorError2 = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion2 && _iterator2.return != null) {
              _iterator2.return();
            }
          } finally {
            if (_didIteratorError2) {
              throw _iteratorError2;
            }
          }
        }
        return {
          Directive: function Directive(node, key, parent, path, ancestors) {
            var name = node.name.value;
            var locations = locationsMap[name];
            if (!locations) {
              context.reportError(new _GraphQLError.GraphQLError(unknownDirectiveMessage(name), [node]));
              return;
            }
            var candidateLocation = getDirectiveLocationForASTPath(ancestors);
            if (candidateLocation && locations.indexOf(candidateLocation) === -1) {
              context.reportError(new _GraphQLError.GraphQLError(misplacedDirectiveMessage(name, candidateLocation), [node]));
            }
          }
        };
      }
      function getDirectiveLocationForASTPath(ancestors) {
        var appliedTo = ancestors[ancestors.length - 1];
        if (!Array.isArray(appliedTo)) {
          switch (appliedTo.kind) {
            case _kinds.Kind.OPERATION_DEFINITION:
              switch (appliedTo.operation) {
                case "query":
                  return _directiveLocation.DirectiveLocation.QUERY;
                case "mutation":
                  return _directiveLocation.DirectiveLocation.MUTATION;
                case "subscription":
                  return _directiveLocation.DirectiveLocation.SUBSCRIPTION;
              }
              break;
            case _kinds.Kind.FIELD:
              return _directiveLocation.DirectiveLocation.FIELD;
            case _kinds.Kind.FRAGMENT_SPREAD:
              return _directiveLocation.DirectiveLocation.FRAGMENT_SPREAD;
            case _kinds.Kind.INLINE_FRAGMENT:
              return _directiveLocation.DirectiveLocation.INLINE_FRAGMENT;
            case _kinds.Kind.FRAGMENT_DEFINITION:
              return _directiveLocation.DirectiveLocation.FRAGMENT_DEFINITION;
            case _kinds.Kind.VARIABLE_DEFINITION:
              return _directiveLocation.DirectiveLocation.VARIABLE_DEFINITION;
            case _kinds.Kind.SCHEMA_DEFINITION:
            case _kinds.Kind.SCHEMA_EXTENSION:
              return _directiveLocation.DirectiveLocation.SCHEMA;
            case _kinds.Kind.SCALAR_TYPE_DEFINITION:
            case _kinds.Kind.SCALAR_TYPE_EXTENSION:
              return _directiveLocation.DirectiveLocation.SCALAR;
            case _kinds.Kind.OBJECT_TYPE_DEFINITION:
            case _kinds.Kind.OBJECT_TYPE_EXTENSION:
              return _directiveLocation.DirectiveLocation.OBJECT;
            case _kinds.Kind.FIELD_DEFINITION:
              return _directiveLocation.DirectiveLocation.FIELD_DEFINITION;
            case _kinds.Kind.INTERFACE_TYPE_DEFINITION:
            case _kinds.Kind.INTERFACE_TYPE_EXTENSION:
              return _directiveLocation.DirectiveLocation.INTERFACE;
            case _kinds.Kind.UNION_TYPE_DEFINITION:
            case _kinds.Kind.UNION_TYPE_EXTENSION:
              return _directiveLocation.DirectiveLocation.UNION;
            case _kinds.Kind.ENUM_TYPE_DEFINITION:
            case _kinds.Kind.ENUM_TYPE_EXTENSION:
              return _directiveLocation.DirectiveLocation.ENUM;
            case _kinds.Kind.ENUM_VALUE_DEFINITION:
              return _directiveLocation.DirectiveLocation.ENUM_VALUE;
            case _kinds.Kind.INPUT_OBJECT_TYPE_DEFINITION:
            case _kinds.Kind.INPUT_OBJECT_TYPE_EXTENSION:
              return _directiveLocation.DirectiveLocation.INPUT_OBJECT;
            case _kinds.Kind.INPUT_VALUE_DEFINITION:
              var parentNode = ancestors[ancestors.length - 3];
              return parentNode.kind === _kinds.Kind.INPUT_OBJECT_TYPE_DEFINITION ? _directiveLocation.DirectiveLocation.INPUT_FIELD_DEFINITION : _directiveLocation.DirectiveLocation.ARGUMENT_DEFINITION;
          }
        }
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/UniqueDirectivesPerLocation.js
  var require_UniqueDirectivesPerLocation = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/UniqueDirectivesPerLocation.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.duplicateDirectiveMessage = duplicateDirectiveMessage;
      exports.UniqueDirectivesPerLocation = UniqueDirectivesPerLocation;
      var _GraphQLError = require_GraphQLError();
      function duplicateDirectiveMessage(directiveName) {
        return 'The directive "'.concat(directiveName, '" can only be used once at ') + "this location.";
      }
      function UniqueDirectivesPerLocation(context) {
        return {
          // Many different AST nodes may contain directives. Rather than listing
          // them all, just listen for entering any node, and check to see if it
          // defines any directives.
          enter: function enter(node) {
            var directives = node.directives;
            if (directives) {
              var knownDirectives = /* @__PURE__ */ Object.create(null);
              var _iteratorNormalCompletion = true;
              var _didIteratorError = false;
              var _iteratorError = void 0;
              try {
                for (var _iterator = directives[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
                  var directive = _step.value;
                  var directiveName = directive.name.value;
                  if (knownDirectives[directiveName]) {
                    context.reportError(new _GraphQLError.GraphQLError(duplicateDirectiveMessage(directiveName), [knownDirectives[directiveName], directive]));
                  } else {
                    knownDirectives[directiveName] = directive;
                  }
                }
              } catch (err) {
                _didIteratorError = true;
                _iteratorError = err;
              } finally {
                try {
                  if (!_iteratorNormalCompletion && _iterator.return != null) {
                    _iterator.return();
                  }
                } finally {
                  if (_didIteratorError) {
                    throw _iteratorError;
                  }
                }
              }
            }
          }
        };
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/KnownArgumentNames.js
  var require_KnownArgumentNames = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/KnownArgumentNames.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.unknownArgMessage = unknownArgMessage;
      exports.unknownDirectiveArgMessage = unknownDirectiveArgMessage;
      exports.KnownArgumentNames = KnownArgumentNames;
      exports.KnownArgumentNamesOnDirectives = KnownArgumentNamesOnDirectives;
      var _GraphQLError = require_GraphQLError();
      var _suggestionList = _interopRequireDefault(require_suggestionList());
      var _quotedOrList = _interopRequireDefault(require_quotedOrList());
      var _kinds = require_kinds();
      var _directives = require_directives();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function _objectSpread(target) {
        for (var i = 1; i < arguments.length; i++) {
          var source = arguments[i] != null ? arguments[i] : {};
          var ownKeys = Object.keys(source);
          if (typeof Object.getOwnPropertySymbols === "function") {
            ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
              return Object.getOwnPropertyDescriptor(source, sym).enumerable;
            }));
          }
          ownKeys.forEach(function(key) {
            _defineProperty(target, key, source[key]);
          });
        }
        return target;
      }
      function _defineProperty(obj, key, value) {
        if (key in obj) {
          Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
        } else {
          obj[key] = value;
        }
        return obj;
      }
      function unknownArgMessage(argName, fieldName, typeName, suggestedArgs) {
        var message = 'Unknown argument "'.concat(argName, '" on field "').concat(fieldName, '" of ') + 'type "'.concat(typeName, '".');
        if (suggestedArgs.length) {
          message += " Did you mean ".concat((0, _quotedOrList.default)(suggestedArgs), "?");
        }
        return message;
      }
      function unknownDirectiveArgMessage(argName, directiveName, suggestedArgs) {
        var message = 'Unknown argument "'.concat(argName, '" on directive "@').concat(directiveName, '".');
        if (suggestedArgs.length) {
          message += " Did you mean ".concat((0, _quotedOrList.default)(suggestedArgs), "?");
        }
        return message;
      }
      function KnownArgumentNames(context) {
        return _objectSpread({}, KnownArgumentNamesOnDirectives(context), {
          Argument: function Argument(argNode) {
            var argDef = context.getArgument();
            var fieldDef = context.getFieldDef();
            var parentType = context.getParentType();
            if (!argDef && fieldDef && parentType) {
              var argName = argNode.name.value;
              var knownArgsNames = fieldDef.args.map(function(arg) {
                return arg.name;
              });
              context.reportError(new _GraphQLError.GraphQLError(unknownArgMessage(argName, fieldDef.name, parentType.name, (0, _suggestionList.default)(argName, knownArgsNames)), argNode));
            }
          }
        });
      }
      function KnownArgumentNamesOnDirectives(context) {
        var directiveArgs = /* @__PURE__ */ Object.create(null);
        var schema2 = context.getSchema();
        var definedDirectives = schema2 ? schema2.getDirectives() : _directives.specifiedDirectives;
        var _iteratorNormalCompletion = true;
        var _didIteratorError = false;
        var _iteratorError = void 0;
        try {
          for (var _iterator = definedDirectives[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
            var directive = _step.value;
            directiveArgs[directive.name] = directive.args.map(function(arg) {
              return arg.name;
            });
          }
        } catch (err) {
          _didIteratorError = true;
          _iteratorError = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
              _iterator.return();
            }
          } finally {
            if (_didIteratorError) {
              throw _iteratorError;
            }
          }
        }
        var astDefinitions = context.getDocument().definitions;
        var _iteratorNormalCompletion2 = true;
        var _didIteratorError2 = false;
        var _iteratorError2 = void 0;
        try {
          for (var _iterator2 = astDefinitions[Symbol.iterator](), _step2; !(_iteratorNormalCompletion2 = (_step2 = _iterator2.next()).done); _iteratorNormalCompletion2 = true) {
            var def = _step2.value;
            if (def.kind === _kinds.Kind.DIRECTIVE_DEFINITION) {
              directiveArgs[def.name.value] = def.arguments ? def.arguments.map(function(arg) {
                return arg.name.value;
              }) : [];
            }
          }
        } catch (err) {
          _didIteratorError2 = true;
          _iteratorError2 = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion2 && _iterator2.return != null) {
              _iterator2.return();
            }
          } finally {
            if (_didIteratorError2) {
              throw _iteratorError2;
            }
          }
        }
        return {
          Directive: function Directive(directiveNode) {
            var directiveName = directiveNode.name.value;
            var knownArgs = directiveArgs[directiveName];
            if (directiveNode.arguments && knownArgs) {
              var _iteratorNormalCompletion3 = true;
              var _didIteratorError3 = false;
              var _iteratorError3 = void 0;
              try {
                for (var _iterator3 = directiveNode.arguments[Symbol.iterator](), _step3; !(_iteratorNormalCompletion3 = (_step3 = _iterator3.next()).done); _iteratorNormalCompletion3 = true) {
                  var argNode = _step3.value;
                  var argName = argNode.name.value;
                  if (knownArgs.indexOf(argName) === -1) {
                    var suggestions = (0, _suggestionList.default)(argName, knownArgs);
                    context.reportError(new _GraphQLError.GraphQLError(unknownDirectiveArgMessage(argName, directiveName, suggestions), argNode));
                  }
                }
              } catch (err) {
                _didIteratorError3 = true;
                _iteratorError3 = err;
              } finally {
                try {
                  if (!_iteratorNormalCompletion3 && _iterator3.return != null) {
                    _iterator3.return();
                  }
                } finally {
                  if (_didIteratorError3) {
                    throw _iteratorError3;
                  }
                }
              }
            }
            return false;
          }
        };
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/UniqueArgumentNames.js
  var require_UniqueArgumentNames = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/UniqueArgumentNames.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.duplicateArgMessage = duplicateArgMessage;
      exports.UniqueArgumentNames = UniqueArgumentNames;
      var _GraphQLError = require_GraphQLError();
      function duplicateArgMessage(argName) {
        return 'There can be only one argument named "'.concat(argName, '".');
      }
      function UniqueArgumentNames(context) {
        var knownArgNames = /* @__PURE__ */ Object.create(null);
        return {
          Field: function Field() {
            knownArgNames = /* @__PURE__ */ Object.create(null);
          },
          Directive: function Directive() {
            knownArgNames = /* @__PURE__ */ Object.create(null);
          },
          Argument: function Argument(node) {
            var argName = node.name.value;
            if (knownArgNames[argName]) {
              context.reportError(new _GraphQLError.GraphQLError(duplicateArgMessage(argName), [knownArgNames[argName], node.name]));
            } else {
              knownArgNames[argName] = node.name;
            }
            return false;
          }
        };
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/ValuesOfCorrectType.js
  var require_ValuesOfCorrectType = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/ValuesOfCorrectType.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.badValueMessage = badValueMessage;
      exports.requiredFieldMessage = requiredFieldMessage;
      exports.unknownFieldMessage = unknownFieldMessage;
      exports.ValuesOfCorrectType = ValuesOfCorrectType;
      var _objectValues = _interopRequireDefault(require_objectValues());
      var _GraphQLError = require_GraphQLError();
      var _printer = require_printer();
      var _definition = require_definition();
      var _inspect = _interopRequireDefault(require_inspect());
      var _isInvalid = _interopRequireDefault(require_isInvalid());
      var _keyMap = _interopRequireDefault(require_keyMap());
      var _orList = _interopRequireDefault(require_orList());
      var _suggestionList = _interopRequireDefault(require_suggestionList());
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function badValueMessage(typeName, valueName, message) {
        return "Expected type ".concat(typeName, ", found ").concat(valueName) + (message ? "; ".concat(message) : ".");
      }
      function requiredFieldMessage(typeName, fieldName, fieldTypeName) {
        return "Field ".concat(typeName, ".").concat(fieldName, " of required type ") + "".concat(fieldTypeName, " was not provided.");
      }
      function unknownFieldMessage(typeName, fieldName, message) {
        return 'Field "'.concat(fieldName, '" is not defined by type ').concat(typeName) + (message ? "; ".concat(message) : ".");
      }
      function ValuesOfCorrectType(context) {
        return {
          NullValue: function NullValue(node) {
            var type = context.getInputType();
            if ((0, _definition.isNonNullType)(type)) {
              context.reportError(new _GraphQLError.GraphQLError(badValueMessage((0, _inspect.default)(type), (0, _printer.print)(node)), node));
            }
          },
          ListValue: function ListValue(node) {
            var type = (0, _definition.getNullableType)(context.getParentInputType());
            if (!(0, _definition.isListType)(type)) {
              isValidScalar(context, node);
              return false;
            }
          },
          ObjectValue: function ObjectValue(node) {
            var type = (0, _definition.getNamedType)(context.getInputType());
            if (!(0, _definition.isInputObjectType)(type)) {
              isValidScalar(context, node);
              return false;
            }
            var fieldNodeMap = (0, _keyMap.default)(node.fields, function(field) {
              return field.name.value;
            });
            var _iteratorNormalCompletion = true;
            var _didIteratorError = false;
            var _iteratorError = void 0;
            try {
              for (var _iterator = (0, _objectValues.default)(type.getFields())[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
                var fieldDef = _step.value;
                var fieldNode = fieldNodeMap[fieldDef.name];
                if (!fieldNode && (0, _definition.isRequiredInputField)(fieldDef)) {
                  var typeStr = (0, _inspect.default)(fieldDef.type);
                  context.reportError(new _GraphQLError.GraphQLError(requiredFieldMessage(type.name, fieldDef.name, typeStr), node));
                }
              }
            } catch (err) {
              _didIteratorError = true;
              _iteratorError = err;
            } finally {
              try {
                if (!_iteratorNormalCompletion && _iterator.return != null) {
                  _iterator.return();
                }
              } finally {
                if (_didIteratorError) {
                  throw _iteratorError;
                }
              }
            }
          },
          ObjectField: function ObjectField(node) {
            var parentType = (0, _definition.getNamedType)(context.getParentInputType());
            var fieldType = context.getInputType();
            if (!fieldType && (0, _definition.isInputObjectType)(parentType)) {
              var suggestions = (0, _suggestionList.default)(node.name.value, Object.keys(parentType.getFields()));
              var didYouMean = suggestions.length !== 0 ? "Did you mean ".concat((0, _orList.default)(suggestions), "?") : void 0;
              context.reportError(new _GraphQLError.GraphQLError(unknownFieldMessage(parentType.name, node.name.value, didYouMean), node));
            }
          },
          EnumValue: function EnumValue(node) {
            var type = (0, _definition.getNamedType)(context.getInputType());
            if (!(0, _definition.isEnumType)(type)) {
              isValidScalar(context, node);
            } else if (!type.getValue(node.value)) {
              context.reportError(new _GraphQLError.GraphQLError(badValueMessage(type.name, (0, _printer.print)(node), enumTypeSuggestion(type, node)), node));
            }
          },
          IntValue: function IntValue(node) {
            return isValidScalar(context, node);
          },
          FloatValue: function FloatValue(node) {
            return isValidScalar(context, node);
          },
          StringValue: function StringValue(node) {
            return isValidScalar(context, node);
          },
          BooleanValue: function BooleanValue(node) {
            return isValidScalar(context, node);
          }
        };
      }
      function isValidScalar(context, node) {
        var locationType = context.getInputType();
        if (!locationType) {
          return;
        }
        var type = (0, _definition.getNamedType)(locationType);
        if (!(0, _definition.isScalarType)(type)) {
          context.reportError(new _GraphQLError.GraphQLError(badValueMessage((0, _inspect.default)(locationType), (0, _printer.print)(node), enumTypeSuggestion(type, node)), node));
          return;
        }
        try {
          var parseResult = type.parseLiteral(
            node,
            void 0
            /* variables */
          );
          if ((0, _isInvalid.default)(parseResult)) {
            context.reportError(new _GraphQLError.GraphQLError(badValueMessage((0, _inspect.default)(locationType), (0, _printer.print)(node)), node));
          }
        } catch (error) {
          context.reportError(new _GraphQLError.GraphQLError(badValueMessage((0, _inspect.default)(locationType), (0, _printer.print)(node), error.message), node, void 0, void 0, void 0, error));
        }
      }
      function enumTypeSuggestion(type, node) {
        if ((0, _definition.isEnumType)(type)) {
          var suggestions = (0, _suggestionList.default)((0, _printer.print)(node), type.getValues().map(function(value) {
            return value.name;
          }));
          if (suggestions.length !== 0) {
            return "Did you mean the enum value ".concat((0, _orList.default)(suggestions), "?");
          }
        }
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/ProvidedRequiredArguments.js
  var require_ProvidedRequiredArguments = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/ProvidedRequiredArguments.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.missingFieldArgMessage = missingFieldArgMessage;
      exports.missingDirectiveArgMessage = missingDirectiveArgMessage;
      exports.ProvidedRequiredArguments = ProvidedRequiredArguments;
      exports.ProvidedRequiredArgumentsOnDirectives = ProvidedRequiredArgumentsOnDirectives;
      var _GraphQLError = require_GraphQLError();
      var _kinds = require_kinds();
      var _inspect = _interopRequireDefault(require_inspect());
      var _keyMap = _interopRequireDefault(require_keyMap());
      var _definition = require_definition();
      var _printer = require_printer();
      var _directives = require_directives();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function _objectSpread(target) {
        for (var i = 1; i < arguments.length; i++) {
          var source = arguments[i] != null ? arguments[i] : {};
          var ownKeys = Object.keys(source);
          if (typeof Object.getOwnPropertySymbols === "function") {
            ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
              return Object.getOwnPropertyDescriptor(source, sym).enumerable;
            }));
          }
          ownKeys.forEach(function(key) {
            _defineProperty(target, key, source[key]);
          });
        }
        return target;
      }
      function _defineProperty(obj, key, value) {
        if (key in obj) {
          Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
        } else {
          obj[key] = value;
        }
        return obj;
      }
      function missingFieldArgMessage(fieldName, argName, type) {
        return 'Field "'.concat(fieldName, '" argument "').concat(argName, '" of type ') + '"'.concat(type, '" is required but not provided.');
      }
      function missingDirectiveArgMessage(directiveName, argName, type) {
        return 'Directive "@'.concat(directiveName, '" argument "').concat(argName, '" of type ') + '"'.concat(type, '" is required but not provided.');
      }
      function ProvidedRequiredArguments(context) {
        return _objectSpread({}, ProvidedRequiredArgumentsOnDirectives(context), {
          Field: {
            // Validate on leave to allow for deeper errors to appear first.
            leave: function leave(fieldNode) {
              var fieldDef = context.getFieldDef();
              if (!fieldDef) {
                return false;
              }
              var argNodes = fieldNode.arguments || [];
              var argNodeMap = (0, _keyMap.default)(argNodes, function(arg) {
                return arg.name.value;
              });
              var _iteratorNormalCompletion = true;
              var _didIteratorError = false;
              var _iteratorError = void 0;
              try {
                for (var _iterator = fieldDef.args[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
                  var argDef = _step.value;
                  var argNode = argNodeMap[argDef.name];
                  if (!argNode && (0, _definition.isRequiredArgument)(argDef)) {
                    context.reportError(new _GraphQLError.GraphQLError(missingFieldArgMessage(fieldDef.name, argDef.name, (0, _inspect.default)(argDef.type)), [fieldNode]));
                  }
                }
              } catch (err) {
                _didIteratorError = true;
                _iteratorError = err;
              } finally {
                try {
                  if (!_iteratorNormalCompletion && _iterator.return != null) {
                    _iterator.return();
                  }
                } finally {
                  if (_didIteratorError) {
                    throw _iteratorError;
                  }
                }
              }
            }
          }
        });
      }
      function ProvidedRequiredArgumentsOnDirectives(context) {
        var requiredArgsMap = /* @__PURE__ */ Object.create(null);
        var schema2 = context.getSchema();
        var definedDirectives = schema2 ? schema2.getDirectives() : _directives.specifiedDirectives;
        var _iteratorNormalCompletion2 = true;
        var _didIteratorError2 = false;
        var _iteratorError2 = void 0;
        try {
          for (var _iterator2 = definedDirectives[Symbol.iterator](), _step2; !(_iteratorNormalCompletion2 = (_step2 = _iterator2.next()).done); _iteratorNormalCompletion2 = true) {
            var directive = _step2.value;
            requiredArgsMap[directive.name] = (0, _keyMap.default)(directive.args.filter(_definition.isRequiredArgument), function(arg) {
              return arg.name;
            });
          }
        } catch (err) {
          _didIteratorError2 = true;
          _iteratorError2 = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion2 && _iterator2.return != null) {
              _iterator2.return();
            }
          } finally {
            if (_didIteratorError2) {
              throw _iteratorError2;
            }
          }
        }
        var astDefinitions = context.getDocument().definitions;
        var _iteratorNormalCompletion3 = true;
        var _didIteratorError3 = false;
        var _iteratorError3 = void 0;
        try {
          for (var _iterator3 = astDefinitions[Symbol.iterator](), _step3; !(_iteratorNormalCompletion3 = (_step3 = _iterator3.next()).done); _iteratorNormalCompletion3 = true) {
            var def = _step3.value;
            if (def.kind === _kinds.Kind.DIRECTIVE_DEFINITION) {
              requiredArgsMap[def.name.value] = (0, _keyMap.default)(def.arguments ? def.arguments.filter(isRequiredArgumentNode) : [], function(arg) {
                return arg.name.value;
              });
            }
          }
        } catch (err) {
          _didIteratorError3 = true;
          _iteratorError3 = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion3 && _iterator3.return != null) {
              _iterator3.return();
            }
          } finally {
            if (_didIteratorError3) {
              throw _iteratorError3;
            }
          }
        }
        return {
          Directive: {
            // Validate on leave to allow for deeper errors to appear first.
            leave: function leave(directiveNode) {
              var directiveName = directiveNode.name.value;
              var requiredArgs = requiredArgsMap[directiveName];
              if (requiredArgs) {
                var argNodes = directiveNode.arguments || [];
                var argNodeMap = (0, _keyMap.default)(argNodes, function(arg) {
                  return arg.name.value;
                });
                var _arr = Object.keys(requiredArgs);
                for (var _i = 0; _i < _arr.length; _i++) {
                  var argName = _arr[_i];
                  if (!argNodeMap[argName]) {
                    var argType = requiredArgs[argName].type;
                    context.reportError(new _GraphQLError.GraphQLError(missingDirectiveArgMessage(directiveName, argName, (0, _definition.isType)(argType) ? (0, _inspect.default)(argType) : (0, _printer.print)(argType)), directiveNode));
                  }
                }
              }
            }
          }
        };
      }
      function isRequiredArgumentNode(arg) {
        return arg.type.kind === _kinds.Kind.NON_NULL_TYPE && arg.defaultValue == null;
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/VariablesInAllowedPosition.js
  var require_VariablesInAllowedPosition = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/VariablesInAllowedPosition.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.badVarPosMessage = badVarPosMessage;
      exports.VariablesInAllowedPosition = VariablesInAllowedPosition;
      var _inspect = _interopRequireDefault(require_inspect());
      var _GraphQLError = require_GraphQLError();
      var _kinds = require_kinds();
      var _definition = require_definition();
      var _typeComparators = require_typeComparators();
      var _typeFromAST = require_typeFromAST();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function badVarPosMessage(varName, varType, expectedType) {
        return 'Variable "$'.concat(varName, '" of type "').concat(varType, '" used in ') + 'position expecting type "'.concat(expectedType, '".');
      }
      function VariablesInAllowedPosition(context) {
        var varDefMap = /* @__PURE__ */ Object.create(null);
        return {
          OperationDefinition: {
            enter: function enter() {
              varDefMap = /* @__PURE__ */ Object.create(null);
            },
            leave: function leave(operation) {
              var usages = context.getRecursiveVariableUsages(operation);
              var _iteratorNormalCompletion = true;
              var _didIteratorError = false;
              var _iteratorError = void 0;
              try {
                for (var _iterator = usages[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
                  var _ref2 = _step.value;
                  var node = _ref2.node;
                  var type = _ref2.type;
                  var defaultValue = _ref2.defaultValue;
                  var varName = node.name.value;
                  var varDef = varDefMap[varName];
                  if (varDef && type) {
                    var schema2 = context.getSchema();
                    var varType = (0, _typeFromAST.typeFromAST)(schema2, varDef.type);
                    if (varType && !allowedVariableUsage(schema2, varType, varDef.defaultValue, type, defaultValue)) {
                      context.reportError(new _GraphQLError.GraphQLError(badVarPosMessage(varName, (0, _inspect.default)(varType), (0, _inspect.default)(type)), [varDef, node]));
                    }
                  }
                }
              } catch (err) {
                _didIteratorError = true;
                _iteratorError = err;
              } finally {
                try {
                  if (!_iteratorNormalCompletion && _iterator.return != null) {
                    _iterator.return();
                  }
                } finally {
                  if (_didIteratorError) {
                    throw _iteratorError;
                  }
                }
              }
            }
          },
          VariableDefinition: function VariableDefinition(node) {
            varDefMap[node.variable.name.value] = node;
          }
        };
      }
      function allowedVariableUsage(schema2, varType, varDefaultValue, locationType, locationDefaultValue) {
        if ((0, _definition.isNonNullType)(locationType) && !(0, _definition.isNonNullType)(varType)) {
          var hasNonNullVariableDefaultValue = varDefaultValue && varDefaultValue.kind !== _kinds.Kind.NULL;
          var hasLocationDefaultValue = locationDefaultValue !== void 0;
          if (!hasNonNullVariableDefaultValue && !hasLocationDefaultValue) {
            return false;
          }
          var nullableLocationType = locationType.ofType;
          return (0, _typeComparators.isTypeSubTypeOf)(schema2, varType, nullableLocationType);
        }
        return (0, _typeComparators.isTypeSubTypeOf)(schema2, varType, locationType);
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/OverlappingFieldsCanBeMerged.js
  var require_OverlappingFieldsCanBeMerged = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/OverlappingFieldsCanBeMerged.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.fieldsConflictMessage = fieldsConflictMessage;
      exports.OverlappingFieldsCanBeMerged = OverlappingFieldsCanBeMerged;
      var _find = _interopRequireDefault(require_find());
      var _objectEntries = _interopRequireDefault(require_objectEntries());
      var _GraphQLError = require_GraphQLError();
      var _inspect = _interopRequireDefault(require_inspect());
      var _kinds = require_kinds();
      var _printer = require_printer();
      var _definition = require_definition();
      var _typeFromAST = require_typeFromAST();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function fieldsConflictMessage(responseName, reason) {
        return 'Fields "'.concat(responseName, '" conflict because ').concat(reasonMessage(reason), ". ") + "Use different aliases on the fields to fetch both if this was intentional.";
      }
      function reasonMessage(reason) {
        if (Array.isArray(reason)) {
          return reason.map(function(_ref) {
            var responseName = _ref[0], subreason = _ref[1];
            return 'subfields "'.concat(responseName, '" conflict because ').concat(reasonMessage(subreason));
          }).join(" and ");
        }
        return reason;
      }
      function OverlappingFieldsCanBeMerged(context) {
        var comparedFragmentPairs = new PairSet();
        var cachedFieldsAndFragmentNames = /* @__PURE__ */ new Map();
        return {
          SelectionSet: function SelectionSet(selectionSet) {
            var conflicts = findConflictsWithinSelectionSet(context, cachedFieldsAndFragmentNames, comparedFragmentPairs, context.getParentType(), selectionSet);
            for (var _i = 0; _i < conflicts.length; _i++) {
              var _ref3 = conflicts[_i];
              var _ref2$ = _ref3[0];
              var responseName = _ref2$[0];
              var reason = _ref2$[1];
              var fields1 = _ref3[1];
              var fields2 = _ref3[2];
              context.reportError(new _GraphQLError.GraphQLError(fieldsConflictMessage(responseName, reason), fields1.concat(fields2)));
            }
          }
        };
      }
      function findConflictsWithinSelectionSet(context, cachedFieldsAndFragmentNames, comparedFragmentPairs, parentType, selectionSet) {
        var conflicts = [];
        var _getFieldsAndFragment = getFieldsAndFragmentNames(context, cachedFieldsAndFragmentNames, parentType, selectionSet), fieldMap = _getFieldsAndFragment[0], fragmentNames = _getFieldsAndFragment[1];
        collectConflictsWithin(context, conflicts, cachedFieldsAndFragmentNames, comparedFragmentPairs, fieldMap);
        if (fragmentNames.length !== 0) {
          var comparedFragments = /* @__PURE__ */ Object.create(null);
          for (var i = 0; i < fragmentNames.length; i++) {
            collectConflictsBetweenFieldsAndFragment(context, conflicts, cachedFieldsAndFragmentNames, comparedFragments, comparedFragmentPairs, false, fieldMap, fragmentNames[i]);
            for (var j = i + 1; j < fragmentNames.length; j++) {
              collectConflictsBetweenFragments(context, conflicts, cachedFieldsAndFragmentNames, comparedFragmentPairs, false, fragmentNames[i], fragmentNames[j]);
            }
          }
        }
        return conflicts;
      }
      function collectConflictsBetweenFieldsAndFragment(context, conflicts, cachedFieldsAndFragmentNames, comparedFragments, comparedFragmentPairs, areMutuallyExclusive, fieldMap, fragmentName) {
        if (comparedFragments[fragmentName]) {
          return;
        }
        comparedFragments[fragmentName] = true;
        var fragment = context.getFragment(fragmentName);
        if (!fragment) {
          return;
        }
        var _getReferencedFieldsA = getReferencedFieldsAndFragmentNames(context, cachedFieldsAndFragmentNames, fragment), fieldMap2 = _getReferencedFieldsA[0], fragmentNames2 = _getReferencedFieldsA[1];
        if (fieldMap === fieldMap2) {
          return;
        }
        collectConflictsBetween(context, conflicts, cachedFieldsAndFragmentNames, comparedFragmentPairs, areMutuallyExclusive, fieldMap, fieldMap2);
        for (var i = 0; i < fragmentNames2.length; i++) {
          collectConflictsBetweenFieldsAndFragment(context, conflicts, cachedFieldsAndFragmentNames, comparedFragments, comparedFragmentPairs, areMutuallyExclusive, fieldMap, fragmentNames2[i]);
        }
      }
      function collectConflictsBetweenFragments(context, conflicts, cachedFieldsAndFragmentNames, comparedFragmentPairs, areMutuallyExclusive, fragmentName1, fragmentName2) {
        if (fragmentName1 === fragmentName2) {
          return;
        }
        if (comparedFragmentPairs.has(fragmentName1, fragmentName2, areMutuallyExclusive)) {
          return;
        }
        comparedFragmentPairs.add(fragmentName1, fragmentName2, areMutuallyExclusive);
        var fragment1 = context.getFragment(fragmentName1);
        var fragment2 = context.getFragment(fragmentName2);
        if (!fragment1 || !fragment2) {
          return;
        }
        var _getReferencedFieldsA2 = getReferencedFieldsAndFragmentNames(context, cachedFieldsAndFragmentNames, fragment1), fieldMap1 = _getReferencedFieldsA2[0], fragmentNames1 = _getReferencedFieldsA2[1];
        var _getReferencedFieldsA3 = getReferencedFieldsAndFragmentNames(context, cachedFieldsAndFragmentNames, fragment2), fieldMap2 = _getReferencedFieldsA3[0], fragmentNames2 = _getReferencedFieldsA3[1];
        collectConflictsBetween(context, conflicts, cachedFieldsAndFragmentNames, comparedFragmentPairs, areMutuallyExclusive, fieldMap1, fieldMap2);
        for (var j = 0; j < fragmentNames2.length; j++) {
          collectConflictsBetweenFragments(context, conflicts, cachedFieldsAndFragmentNames, comparedFragmentPairs, areMutuallyExclusive, fragmentName1, fragmentNames2[j]);
        }
        for (var i = 0; i < fragmentNames1.length; i++) {
          collectConflictsBetweenFragments(context, conflicts, cachedFieldsAndFragmentNames, comparedFragmentPairs, areMutuallyExclusive, fragmentNames1[i], fragmentName2);
        }
      }
      function findConflictsBetweenSubSelectionSets(context, cachedFieldsAndFragmentNames, comparedFragmentPairs, areMutuallyExclusive, parentType1, selectionSet1, parentType2, selectionSet2) {
        var conflicts = [];
        var _getFieldsAndFragment2 = getFieldsAndFragmentNames(context, cachedFieldsAndFragmentNames, parentType1, selectionSet1), fieldMap1 = _getFieldsAndFragment2[0], fragmentNames1 = _getFieldsAndFragment2[1];
        var _getFieldsAndFragment3 = getFieldsAndFragmentNames(context, cachedFieldsAndFragmentNames, parentType2, selectionSet2), fieldMap2 = _getFieldsAndFragment3[0], fragmentNames2 = _getFieldsAndFragment3[1];
        collectConflictsBetween(context, conflicts, cachedFieldsAndFragmentNames, comparedFragmentPairs, areMutuallyExclusive, fieldMap1, fieldMap2);
        if (fragmentNames2.length !== 0) {
          var comparedFragments = /* @__PURE__ */ Object.create(null);
          for (var j = 0; j < fragmentNames2.length; j++) {
            collectConflictsBetweenFieldsAndFragment(context, conflicts, cachedFieldsAndFragmentNames, comparedFragments, comparedFragmentPairs, areMutuallyExclusive, fieldMap1, fragmentNames2[j]);
          }
        }
        if (fragmentNames1.length !== 0) {
          var _comparedFragments = /* @__PURE__ */ Object.create(null);
          for (var i = 0; i < fragmentNames1.length; i++) {
            collectConflictsBetweenFieldsAndFragment(context, conflicts, cachedFieldsAndFragmentNames, _comparedFragments, comparedFragmentPairs, areMutuallyExclusive, fieldMap2, fragmentNames1[i]);
          }
        }
        for (var _i2 = 0; _i2 < fragmentNames1.length; _i2++) {
          for (var _j = 0; _j < fragmentNames2.length; _j++) {
            collectConflictsBetweenFragments(context, conflicts, cachedFieldsAndFragmentNames, comparedFragmentPairs, areMutuallyExclusive, fragmentNames1[_i2], fragmentNames2[_j]);
          }
        }
        return conflicts;
      }
      function collectConflictsWithin(context, conflicts, cachedFieldsAndFragmentNames, comparedFragmentPairs, fieldMap) {
        var _iteratorNormalCompletion = true;
        var _didIteratorError = false;
        var _iteratorError = void 0;
        try {
          for (var _iterator = (0, _objectEntries.default)(fieldMap)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
            var _ref5 = _step.value;
            var responseName = _ref5[0];
            var fields = _ref5[1];
            if (fields.length > 1) {
              for (var i = 0; i < fields.length; i++) {
                for (var j = i + 1; j < fields.length; j++) {
                  var conflict = findConflict(
                    context,
                    cachedFieldsAndFragmentNames,
                    comparedFragmentPairs,
                    false,
                    // within one collection is never mutually exclusive
                    responseName,
                    fields[i],
                    fields[j]
                  );
                  if (conflict) {
                    conflicts.push(conflict);
                  }
                }
              }
            }
          }
        } catch (err) {
          _didIteratorError = true;
          _iteratorError = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
              _iterator.return();
            }
          } finally {
            if (_didIteratorError) {
              throw _iteratorError;
            }
          }
        }
      }
      function collectConflictsBetween(context, conflicts, cachedFieldsAndFragmentNames, comparedFragmentPairs, parentFieldsAreMutuallyExclusive, fieldMap1, fieldMap2) {
        var _arr = Object.keys(fieldMap1);
        for (var _i3 = 0; _i3 < _arr.length; _i3++) {
          var responseName = _arr[_i3];
          var fields2 = fieldMap2[responseName];
          if (fields2) {
            var fields1 = fieldMap1[responseName];
            for (var i = 0; i < fields1.length; i++) {
              for (var j = 0; j < fields2.length; j++) {
                var conflict = findConflict(context, cachedFieldsAndFragmentNames, comparedFragmentPairs, parentFieldsAreMutuallyExclusive, responseName, fields1[i], fields2[j]);
                if (conflict) {
                  conflicts.push(conflict);
                }
              }
            }
          }
        }
      }
      function findConflict(context, cachedFieldsAndFragmentNames, comparedFragmentPairs, parentFieldsAreMutuallyExclusive, responseName, field1, field2) {
        var parentType1 = field1[0], node1 = field1[1], def1 = field1[2];
        var parentType2 = field2[0], node2 = field2[1], def2 = field2[2];
        var areMutuallyExclusive = parentFieldsAreMutuallyExclusive || parentType1 !== parentType2 && (0, _definition.isObjectType)(parentType1) && (0, _definition.isObjectType)(parentType2);
        var type1 = def1 && def1.type;
        var type2 = def2 && def2.type;
        if (!areMutuallyExclusive) {
          var name1 = node1.name.value;
          var name2 = node2.name.value;
          if (name1 !== name2) {
            return [[responseName, "".concat(name1, " and ").concat(name2, " are different fields")], [node1], [node2]];
          }
          if (!sameArguments(node1.arguments || [], node2.arguments || [])) {
            return [[responseName, "they have differing arguments"], [node1], [node2]];
          }
        }
        if (type1 && type2 && doTypesConflict(type1, type2)) {
          return [[responseName, "they return conflicting types ".concat((0, _inspect.default)(type1), " and ").concat((0, _inspect.default)(type2))], [node1], [node2]];
        }
        var selectionSet1 = node1.selectionSet;
        var selectionSet2 = node2.selectionSet;
        if (selectionSet1 && selectionSet2) {
          var conflicts = findConflictsBetweenSubSelectionSets(context, cachedFieldsAndFragmentNames, comparedFragmentPairs, areMutuallyExclusive, (0, _definition.getNamedType)(type1), selectionSet1, (0, _definition.getNamedType)(type2), selectionSet2);
          return subfieldConflicts(conflicts, responseName, node1, node2);
        }
      }
      function sameArguments(arguments1, arguments2) {
        if (arguments1.length !== arguments2.length) {
          return false;
        }
        return arguments1.every(function(argument1) {
          var argument2 = (0, _find.default)(arguments2, function(argument) {
            return argument.name.value === argument1.name.value;
          });
          if (!argument2) {
            return false;
          }
          return sameValue(argument1.value, argument2.value);
        });
      }
      function sameValue(value1, value2) {
        return !value1 && !value2 || (0, _printer.print)(value1) === (0, _printer.print)(value2);
      }
      function doTypesConflict(type1, type2) {
        if ((0, _definition.isListType)(type1)) {
          return (0, _definition.isListType)(type2) ? doTypesConflict(type1.ofType, type2.ofType) : true;
        }
        if ((0, _definition.isListType)(type2)) {
          return true;
        }
        if ((0, _definition.isNonNullType)(type1)) {
          return (0, _definition.isNonNullType)(type2) ? doTypesConflict(type1.ofType, type2.ofType) : true;
        }
        if ((0, _definition.isNonNullType)(type2)) {
          return true;
        }
        if ((0, _definition.isLeafType)(type1) || (0, _definition.isLeafType)(type2)) {
          return type1 !== type2;
        }
        return false;
      }
      function getFieldsAndFragmentNames(context, cachedFieldsAndFragmentNames, parentType, selectionSet) {
        var cached = cachedFieldsAndFragmentNames.get(selectionSet);
        if (!cached) {
          var nodeAndDefs = /* @__PURE__ */ Object.create(null);
          var fragmentNames = /* @__PURE__ */ Object.create(null);
          _collectFieldsAndFragmentNames(context, parentType, selectionSet, nodeAndDefs, fragmentNames);
          cached = [nodeAndDefs, Object.keys(fragmentNames)];
          cachedFieldsAndFragmentNames.set(selectionSet, cached);
        }
        return cached;
      }
      function getReferencedFieldsAndFragmentNames(context, cachedFieldsAndFragmentNames, fragment) {
        var cached = cachedFieldsAndFragmentNames.get(fragment.selectionSet);
        if (cached) {
          return cached;
        }
        var fragmentType = (0, _typeFromAST.typeFromAST)(context.getSchema(), fragment.typeCondition);
        return getFieldsAndFragmentNames(context, cachedFieldsAndFragmentNames, fragmentType, fragment.selectionSet);
      }
      function _collectFieldsAndFragmentNames(context, parentType, selectionSet, nodeAndDefs, fragmentNames) {
        for (var i = 0; i < selectionSet.selections.length; i++) {
          var selection = selectionSet.selections[i];
          switch (selection.kind) {
            case _kinds.Kind.FIELD:
              var fieldName = selection.name.value;
              var fieldDef = void 0;
              if ((0, _definition.isObjectType)(parentType) || (0, _definition.isInterfaceType)(parentType)) {
                fieldDef = parentType.getFields()[fieldName];
              }
              var responseName = selection.alias ? selection.alias.value : fieldName;
              if (!nodeAndDefs[responseName]) {
                nodeAndDefs[responseName] = [];
              }
              nodeAndDefs[responseName].push([parentType, selection, fieldDef]);
              break;
            case _kinds.Kind.FRAGMENT_SPREAD:
              fragmentNames[selection.name.value] = true;
              break;
            case _kinds.Kind.INLINE_FRAGMENT:
              var typeCondition = selection.typeCondition;
              var inlineFragmentType = typeCondition ? (0, _typeFromAST.typeFromAST)(context.getSchema(), typeCondition) : parentType;
              _collectFieldsAndFragmentNames(context, inlineFragmentType, selection.selectionSet, nodeAndDefs, fragmentNames);
              break;
          }
        }
      }
      function subfieldConflicts(conflicts, responseName, node1, node2) {
        if (conflicts.length > 0) {
          return [[responseName, conflicts.map(function(_ref6) {
            var reason = _ref6[0];
            return reason;
          })], conflicts.reduce(function(allFields, _ref7) {
            var fields1 = _ref7[1];
            return allFields.concat(fields1);
          }, [node1]), conflicts.reduce(function(allFields, _ref8) {
            var fields2 = _ref8[2];
            return allFields.concat(fields2);
          }, [node2])];
        }
      }
      var PairSet = /* @__PURE__ */ function() {
        function PairSet2() {
          this._data = /* @__PURE__ */ Object.create(null);
        }
        var _proto = PairSet2.prototype;
        _proto.has = function has(a, b, areMutuallyExclusive) {
          var first = this._data[a];
          var result = first && first[b];
          if (result === void 0) {
            return false;
          }
          if (areMutuallyExclusive === false) {
            return result === false;
          }
          return true;
        };
        _proto.add = function add(a, b, areMutuallyExclusive) {
          _pairSetAdd(this._data, a, b, areMutuallyExclusive);
          _pairSetAdd(this._data, b, a, areMutuallyExclusive);
        };
        return PairSet2;
      }();
      function _pairSetAdd(data, a, b, areMutuallyExclusive) {
        var map = data[a];
        if (!map) {
          map = /* @__PURE__ */ Object.create(null);
          data[a] = map;
        }
        map[b] = areMutuallyExclusive;
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/UniqueInputFieldNames.js
  var require_UniqueInputFieldNames = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/UniqueInputFieldNames.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.duplicateInputFieldMessage = duplicateInputFieldMessage;
      exports.UniqueInputFieldNames = UniqueInputFieldNames;
      var _GraphQLError = require_GraphQLError();
      function duplicateInputFieldMessage(fieldName) {
        return 'There can be only one input field named "'.concat(fieldName, '".');
      }
      function UniqueInputFieldNames(context) {
        var knownNameStack = [];
        var knownNames = /* @__PURE__ */ Object.create(null);
        return {
          ObjectValue: {
            enter: function enter() {
              knownNameStack.push(knownNames);
              knownNames = /* @__PURE__ */ Object.create(null);
            },
            leave: function leave() {
              knownNames = knownNameStack.pop();
            }
          },
          ObjectField: function ObjectField(node) {
            var fieldName = node.name.value;
            if (knownNames[fieldName]) {
              context.reportError(new _GraphQLError.GraphQLError(duplicateInputFieldMessage(fieldName), [knownNames[fieldName], node.name]));
            } else {
              knownNames[fieldName] = node.name;
            }
            return false;
          }
        };
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/LoneSchemaDefinition.js
  var require_LoneSchemaDefinition = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/LoneSchemaDefinition.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.schemaDefinitionNotAloneMessage = schemaDefinitionNotAloneMessage;
      exports.canNotDefineSchemaWithinExtensionMessage = canNotDefineSchemaWithinExtensionMessage;
      exports.LoneSchemaDefinition = LoneSchemaDefinition;
      var _GraphQLError = require_GraphQLError();
      function schemaDefinitionNotAloneMessage() {
        return "Must provide only one schema definition.";
      }
      function canNotDefineSchemaWithinExtensionMessage() {
        return "Cannot define a new schema within a schema extension.";
      }
      function LoneSchemaDefinition(context) {
        var oldSchema = context.getSchema();
        var alreadyDefined = oldSchema && (oldSchema.astNode || oldSchema.getQueryType() || oldSchema.getMutationType() || oldSchema.getSubscriptionType());
        var schemaDefinitionsCount = 0;
        return {
          SchemaDefinition: function SchemaDefinition(node) {
            if (alreadyDefined) {
              context.reportError(new _GraphQLError.GraphQLError(canNotDefineSchemaWithinExtensionMessage(), node));
              return;
            }
            if (schemaDefinitionsCount > 0) {
              context.reportError(new _GraphQLError.GraphQLError(schemaDefinitionNotAloneMessage(), node));
            }
            ++schemaDefinitionsCount;
          }
        };
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/UniqueOperationTypes.js
  var require_UniqueOperationTypes = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/UniqueOperationTypes.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.duplicateOperationTypeMessage = duplicateOperationTypeMessage;
      exports.existedOperationTypeMessage = existedOperationTypeMessage;
      exports.UniqueOperationTypes = UniqueOperationTypes;
      var _GraphQLError = require_GraphQLError();
      function duplicateOperationTypeMessage(operation) {
        return "There can be only one ".concat(operation, " type in schema.");
      }
      function existedOperationTypeMessage(operation) {
        return "Type for ".concat(operation, " already defined in the schema. ") + "It cannot be redefined.";
      }
      function UniqueOperationTypes(context) {
        var schema2 = context.getSchema();
        var definedOperationTypes = /* @__PURE__ */ Object.create(null);
        var existingOperationTypes = schema2 ? {
          query: schema2.getQueryType(),
          mutation: schema2.getMutationType(),
          subscription: schema2.getSubscriptionType()
        } : {};
        return {
          SchemaDefinition: checkOperationTypes,
          SchemaExtension: checkOperationTypes
        };
        function checkOperationTypes(node) {
          if (node.operationTypes) {
            var _iteratorNormalCompletion = true;
            var _didIteratorError = false;
            var _iteratorError = void 0;
            try {
              for (var _iterator = (node.operationTypes || [])[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
                var operationType = _step.value;
                var operation = operationType.operation;
                var alreadyDefinedOperationType = definedOperationTypes[operation];
                if (existingOperationTypes[operation]) {
                  context.reportError(new _GraphQLError.GraphQLError(existedOperationTypeMessage(operation), operationType));
                } else if (alreadyDefinedOperationType) {
                  context.reportError(new _GraphQLError.GraphQLError(duplicateOperationTypeMessage(operation), [alreadyDefinedOperationType, operationType]));
                } else {
                  definedOperationTypes[operation] = operationType;
                }
              }
            } catch (err) {
              _didIteratorError = true;
              _iteratorError = err;
            } finally {
              try {
                if (!_iteratorNormalCompletion && _iterator.return != null) {
                  _iterator.return();
                }
              } finally {
                if (_didIteratorError) {
                  throw _iteratorError;
                }
              }
            }
          }
          return false;
        }
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/UniqueTypeNames.js
  var require_UniqueTypeNames = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/UniqueTypeNames.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.duplicateTypeNameMessage = duplicateTypeNameMessage;
      exports.existedTypeNameMessage = existedTypeNameMessage;
      exports.UniqueTypeNames = UniqueTypeNames;
      var _GraphQLError = require_GraphQLError();
      function duplicateTypeNameMessage(typeName) {
        return 'There can be only one type named "'.concat(typeName, '".');
      }
      function existedTypeNameMessage(typeName) {
        return 'Type "'.concat(typeName, '" already exists in the schema. ') + "It cannot also be defined in this type definition.";
      }
      function UniqueTypeNames(context) {
        var knownTypeNames = /* @__PURE__ */ Object.create(null);
        var schema2 = context.getSchema();
        return {
          ScalarTypeDefinition: checkTypeName,
          ObjectTypeDefinition: checkTypeName,
          InterfaceTypeDefinition: checkTypeName,
          UnionTypeDefinition: checkTypeName,
          EnumTypeDefinition: checkTypeName,
          InputObjectTypeDefinition: checkTypeName
        };
        function checkTypeName(node) {
          var typeName = node.name.value;
          if (schema2 && schema2.getType(typeName)) {
            context.reportError(new _GraphQLError.GraphQLError(existedTypeNameMessage(typeName), node.name));
            return;
          }
          if (knownTypeNames[typeName]) {
            context.reportError(new _GraphQLError.GraphQLError(duplicateTypeNameMessage(typeName), [knownTypeNames[typeName], node.name]));
          } else {
            knownTypeNames[typeName] = node.name;
          }
          return false;
        }
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/UniqueEnumValueNames.js
  var require_UniqueEnumValueNames = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/UniqueEnumValueNames.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.duplicateEnumValueNameMessage = duplicateEnumValueNameMessage;
      exports.existedEnumValueNameMessage = existedEnumValueNameMessage;
      exports.UniqueEnumValueNames = UniqueEnumValueNames;
      var _GraphQLError = require_GraphQLError();
      var _definition = require_definition();
      function duplicateEnumValueNameMessage(typeName, valueName) {
        return 'Enum value "'.concat(typeName, ".").concat(valueName, '" can only be defined once.');
      }
      function existedEnumValueNameMessage(typeName, valueName) {
        return 'Enum value "'.concat(typeName, ".").concat(valueName, '" already exists in the schema. ') + "It cannot also be defined in this type extension.";
      }
      function UniqueEnumValueNames(context) {
        var schema2 = context.getSchema();
        var existingTypeMap = schema2 ? schema2.getTypeMap() : /* @__PURE__ */ Object.create(null);
        var knownValueNames = /* @__PURE__ */ Object.create(null);
        return {
          EnumTypeDefinition: checkValueUniqueness,
          EnumTypeExtension: checkValueUniqueness
        };
        function checkValueUniqueness(node) {
          var typeName = node.name.value;
          if (!knownValueNames[typeName]) {
            knownValueNames[typeName] = /* @__PURE__ */ Object.create(null);
          }
          var valueNames = knownValueNames[typeName];
          if (node.values) {
            var _iteratorNormalCompletion = true;
            var _didIteratorError = false;
            var _iteratorError = void 0;
            try {
              for (var _iterator = node.values[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
                var valueDef = _step.value;
                var valueName = valueDef.name.value;
                var existingType = existingTypeMap[typeName];
                if ((0, _definition.isEnumType)(existingType) && existingType.getValue(valueName)) {
                  context.reportError(new _GraphQLError.GraphQLError(existedEnumValueNameMessage(typeName, valueName), valueDef.name));
                  continue;
                }
                if (valueNames[valueName]) {
                  context.reportError(new _GraphQLError.GraphQLError(duplicateEnumValueNameMessage(typeName, valueName), [valueNames[valueName], valueDef.name]));
                } else {
                  valueNames[valueName] = valueDef.name;
                }
              }
            } catch (err) {
              _didIteratorError = true;
              _iteratorError = err;
            } finally {
              try {
                if (!_iteratorNormalCompletion && _iterator.return != null) {
                  _iterator.return();
                }
              } finally {
                if (_didIteratorError) {
                  throw _iteratorError;
                }
              }
            }
          }
          return false;
        }
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/UniqueFieldDefinitionNames.js
  var require_UniqueFieldDefinitionNames = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/UniqueFieldDefinitionNames.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.duplicateFieldDefinitionNameMessage = duplicateFieldDefinitionNameMessage;
      exports.existedFieldDefinitionNameMessage = existedFieldDefinitionNameMessage;
      exports.UniqueFieldDefinitionNames = UniqueFieldDefinitionNames;
      var _GraphQLError = require_GraphQLError();
      var _definition = require_definition();
      function duplicateFieldDefinitionNameMessage(typeName, fieldName) {
        return 'Field "'.concat(typeName, ".").concat(fieldName, '" can only be defined once.');
      }
      function existedFieldDefinitionNameMessage(typeName, fieldName) {
        return 'Field "'.concat(typeName, ".").concat(fieldName, '" already exists in the schema. ') + "It cannot also be defined in this type extension.";
      }
      function UniqueFieldDefinitionNames(context) {
        var schema2 = context.getSchema();
        var existingTypeMap = schema2 ? schema2.getTypeMap() : /* @__PURE__ */ Object.create(null);
        var knownFieldNames = /* @__PURE__ */ Object.create(null);
        return {
          InputObjectTypeDefinition: checkFieldUniqueness,
          InputObjectTypeExtension: checkFieldUniqueness,
          InterfaceTypeDefinition: checkFieldUniqueness,
          InterfaceTypeExtension: checkFieldUniqueness,
          ObjectTypeDefinition: checkFieldUniqueness,
          ObjectTypeExtension: checkFieldUniqueness
        };
        function checkFieldUniqueness(node) {
          var typeName = node.name.value;
          if (!knownFieldNames[typeName]) {
            knownFieldNames[typeName] = /* @__PURE__ */ Object.create(null);
          }
          var fieldNames = knownFieldNames[typeName];
          if (node.fields) {
            var _iteratorNormalCompletion = true;
            var _didIteratorError = false;
            var _iteratorError = void 0;
            try {
              for (var _iterator = node.fields[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
                var fieldDef = _step.value;
                var fieldName = fieldDef.name.value;
                if (hasField(existingTypeMap[typeName], fieldName)) {
                  context.reportError(new _GraphQLError.GraphQLError(existedFieldDefinitionNameMessage(typeName, fieldName), fieldDef.name));
                  continue;
                }
                if (fieldNames[fieldName]) {
                  context.reportError(new _GraphQLError.GraphQLError(duplicateFieldDefinitionNameMessage(typeName, fieldName), [fieldNames[fieldName], fieldDef.name]));
                } else {
                  fieldNames[fieldName] = fieldDef.name;
                }
              }
            } catch (err) {
              _didIteratorError = true;
              _iteratorError = err;
            } finally {
              try {
                if (!_iteratorNormalCompletion && _iterator.return != null) {
                  _iterator.return();
                }
              } finally {
                if (_didIteratorError) {
                  throw _iteratorError;
                }
              }
            }
          }
          return false;
        }
      }
      function hasField(type, fieldName) {
        if ((0, _definition.isObjectType)(type) || (0, _definition.isInterfaceType)(type) || (0, _definition.isInputObjectType)(type)) {
          return type.getFields()[fieldName];
        }
        return false;
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/UniqueDirectiveNames.js
  var require_UniqueDirectiveNames = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/UniqueDirectiveNames.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.duplicateDirectiveNameMessage = duplicateDirectiveNameMessage;
      exports.existedDirectiveNameMessage = existedDirectiveNameMessage;
      exports.UniqueDirectiveNames = UniqueDirectiveNames;
      var _GraphQLError = require_GraphQLError();
      function duplicateDirectiveNameMessage(directiveName) {
        return 'There can be only one directive named "'.concat(directiveName, '".');
      }
      function existedDirectiveNameMessage(directiveName) {
        return 'Directive "'.concat(directiveName, '" already exists in the schema. ') + "It cannot be redefined.";
      }
      function UniqueDirectiveNames(context) {
        var knownDirectiveNames = /* @__PURE__ */ Object.create(null);
        var schema2 = context.getSchema();
        return {
          DirectiveDefinition: function DirectiveDefinition(node) {
            var directiveName = node.name.value;
            if (schema2 && schema2.getDirective(directiveName)) {
              context.reportError(new _GraphQLError.GraphQLError(existedDirectiveNameMessage(directiveName), node.name));
              return;
            }
            if (knownDirectiveNames[directiveName]) {
              context.reportError(new _GraphQLError.GraphQLError(duplicateDirectiveNameMessage(directiveName), [knownDirectiveNames[directiveName], node.name]));
            } else {
              knownDirectiveNames[directiveName] = node.name;
            }
            return false;
          }
        };
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/PossibleTypeExtensions.js
  var require_PossibleTypeExtensions = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/rules/PossibleTypeExtensions.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.extendingUnknownTypeMessage = extendingUnknownTypeMessage;
      exports.extendingDifferentTypeKindMessage = extendingDifferentTypeKindMessage;
      exports.PossibleTypeExtensions = PossibleTypeExtensions;
      var _quotedOrList = _interopRequireDefault(require_quotedOrList());
      var _suggestionList = _interopRequireDefault(require_suggestionList());
      var _GraphQLError = require_GraphQLError();
      var _kinds = require_kinds();
      var _predicates = require_predicates();
      var _definition = require_definition();
      var _defKindToExtKind;
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function _defineProperty(obj, key, value) {
        if (key in obj) {
          Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
        } else {
          obj[key] = value;
        }
        return obj;
      }
      function extendingUnknownTypeMessage(typeName, suggestedTypes) {
        var message = 'Cannot extend type "'.concat(typeName, '" because it does not defined.');
        if (suggestedTypes.length) {
          message += " Did you mean ".concat((0, _quotedOrList.default)(suggestedTypes), "?");
        }
        return message;
      }
      function extendingDifferentTypeKindMessage(typeName, kind) {
        return "Cannot extend non-".concat(kind, ' type "').concat(typeName, '".');
      }
      function PossibleTypeExtensions(context) {
        var schema2 = context.getSchema();
        var definedTypes = /* @__PURE__ */ Object.create(null);
        var _iteratorNormalCompletion = true;
        var _didIteratorError = false;
        var _iteratorError = void 0;
        try {
          for (var _iterator = context.getDocument().definitions[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
            var def = _step.value;
            if ((0, _predicates.isTypeDefinitionNode)(def)) {
              definedTypes[def.name.value] = def;
            }
          }
        } catch (err) {
          _didIteratorError = true;
          _iteratorError = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
              _iterator.return();
            }
          } finally {
            if (_didIteratorError) {
              throw _iteratorError;
            }
          }
        }
        return {
          ScalarTypeExtension: checkExtension,
          ObjectTypeExtension: checkExtension,
          InterfaceTypeExtension: checkExtension,
          UnionTypeExtension: checkExtension,
          EnumTypeExtension: checkExtension,
          InputObjectTypeExtension: checkExtension
        };
        function checkExtension(node) {
          var typeName = node.name.value;
          var defNode = definedTypes[typeName];
          var existingType = schema2 && schema2.getType(typeName);
          if (defNode) {
            var expectedKind = defKindToExtKind[defNode.kind];
            if (expectedKind !== node.kind) {
              context.reportError(new _GraphQLError.GraphQLError(extendingDifferentTypeKindMessage(typeName, extensionKindToTypeName(expectedKind)), [defNode, node]));
            }
          } else if (existingType) {
            var _expectedKind = typeToExtKind(existingType);
            if (_expectedKind !== node.kind) {
              context.reportError(new _GraphQLError.GraphQLError(extendingDifferentTypeKindMessage(typeName, extensionKindToTypeName(_expectedKind)), node));
            }
          } else {
            var allTypeNames = Object.keys(definedTypes);
            if (schema2) {
              allTypeNames = allTypeNames.concat(Object.keys(schema2.getTypeMap()));
            }
            var suggestedTypes = (0, _suggestionList.default)(typeName, allTypeNames);
            context.reportError(new _GraphQLError.GraphQLError(extendingUnknownTypeMessage(typeName, suggestedTypes), node.name));
          }
        }
      }
      var defKindToExtKind = (_defKindToExtKind = {}, _defineProperty(_defKindToExtKind, _kinds.Kind.SCALAR_TYPE_DEFINITION, _kinds.Kind.SCALAR_TYPE_EXTENSION), _defineProperty(_defKindToExtKind, _kinds.Kind.OBJECT_TYPE_DEFINITION, _kinds.Kind.OBJECT_TYPE_EXTENSION), _defineProperty(_defKindToExtKind, _kinds.Kind.INTERFACE_TYPE_DEFINITION, _kinds.Kind.INTERFACE_TYPE_EXTENSION), _defineProperty(_defKindToExtKind, _kinds.Kind.UNION_TYPE_DEFINITION, _kinds.Kind.UNION_TYPE_EXTENSION), _defineProperty(_defKindToExtKind, _kinds.Kind.ENUM_TYPE_DEFINITION, _kinds.Kind.ENUM_TYPE_EXTENSION), _defineProperty(_defKindToExtKind, _kinds.Kind.INPUT_OBJECT_TYPE_DEFINITION, _kinds.Kind.INPUT_OBJECT_TYPE_EXTENSION), _defKindToExtKind);
      function typeToExtKind(type) {
        if ((0, _definition.isScalarType)(type)) {
          return _kinds.Kind.SCALAR_TYPE_EXTENSION;
        } else if ((0, _definition.isObjectType)(type)) {
          return _kinds.Kind.OBJECT_TYPE_EXTENSION;
        } else if ((0, _definition.isInterfaceType)(type)) {
          return _kinds.Kind.INTERFACE_TYPE_EXTENSION;
        } else if ((0, _definition.isUnionType)(type)) {
          return _kinds.Kind.UNION_TYPE_EXTENSION;
        } else if ((0, _definition.isEnumType)(type)) {
          return _kinds.Kind.ENUM_TYPE_EXTENSION;
        } else if ((0, _definition.isInputObjectType)(type)) {
          return _kinds.Kind.INPUT_OBJECT_TYPE_EXTENSION;
        }
      }
      function extensionKindToTypeName(kind) {
        switch (kind) {
          case _kinds.Kind.SCALAR_TYPE_EXTENSION:
            return "scalar";
          case _kinds.Kind.OBJECT_TYPE_EXTENSION:
            return "object";
          case _kinds.Kind.INTERFACE_TYPE_EXTENSION:
            return "interface";
          case _kinds.Kind.UNION_TYPE_EXTENSION:
            return "union";
          case _kinds.Kind.ENUM_TYPE_EXTENSION:
            return "enum";
          case _kinds.Kind.INPUT_OBJECT_TYPE_EXTENSION:
            return "input object";
          default:
            return "unknown type";
        }
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/specifiedRules.js
  var require_specifiedRules = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/specifiedRules.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.specifiedSDLRules = exports.specifiedRules = void 0;
      var _ExecutableDefinitions = require_ExecutableDefinitions();
      var _UniqueOperationNames = require_UniqueOperationNames();
      var _LoneAnonymousOperation = require_LoneAnonymousOperation();
      var _SingleFieldSubscriptions = require_SingleFieldSubscriptions();
      var _KnownTypeNames = require_KnownTypeNames();
      var _FragmentsOnCompositeTypes = require_FragmentsOnCompositeTypes();
      var _VariablesAreInputTypes = require_VariablesAreInputTypes();
      var _ScalarLeafs = require_ScalarLeafs();
      var _FieldsOnCorrectType = require_FieldsOnCorrectType();
      var _UniqueFragmentNames = require_UniqueFragmentNames();
      var _KnownFragmentNames = require_KnownFragmentNames();
      var _NoUnusedFragments = require_NoUnusedFragments();
      var _PossibleFragmentSpreads = require_PossibleFragmentSpreads();
      var _NoFragmentCycles = require_NoFragmentCycles();
      var _UniqueVariableNames = require_UniqueVariableNames();
      var _NoUndefinedVariables = require_NoUndefinedVariables();
      var _NoUnusedVariables = require_NoUnusedVariables();
      var _KnownDirectives = require_KnownDirectives();
      var _UniqueDirectivesPerLocation = require_UniqueDirectivesPerLocation();
      var _KnownArgumentNames = require_KnownArgumentNames();
      var _UniqueArgumentNames = require_UniqueArgumentNames();
      var _ValuesOfCorrectType = require_ValuesOfCorrectType();
      var _ProvidedRequiredArguments = require_ProvidedRequiredArguments();
      var _VariablesInAllowedPosition = require_VariablesInAllowedPosition();
      var _OverlappingFieldsCanBeMerged = require_OverlappingFieldsCanBeMerged();
      var _UniqueInputFieldNames = require_UniqueInputFieldNames();
      var _LoneSchemaDefinition = require_LoneSchemaDefinition();
      var _UniqueOperationTypes = require_UniqueOperationTypes();
      var _UniqueTypeNames = require_UniqueTypeNames();
      var _UniqueEnumValueNames = require_UniqueEnumValueNames();
      var _UniqueFieldDefinitionNames = require_UniqueFieldDefinitionNames();
      var _UniqueDirectiveNames = require_UniqueDirectiveNames();
      var _PossibleTypeExtensions = require_PossibleTypeExtensions();
      var specifiedRules = [_ExecutableDefinitions.ExecutableDefinitions, _UniqueOperationNames.UniqueOperationNames, _LoneAnonymousOperation.LoneAnonymousOperation, _SingleFieldSubscriptions.SingleFieldSubscriptions, _KnownTypeNames.KnownTypeNames, _FragmentsOnCompositeTypes.FragmentsOnCompositeTypes, _VariablesAreInputTypes.VariablesAreInputTypes, _ScalarLeafs.ScalarLeafs, _FieldsOnCorrectType.FieldsOnCorrectType, _UniqueFragmentNames.UniqueFragmentNames, _KnownFragmentNames.KnownFragmentNames, _NoUnusedFragments.NoUnusedFragments, _PossibleFragmentSpreads.PossibleFragmentSpreads, _NoFragmentCycles.NoFragmentCycles, _UniqueVariableNames.UniqueVariableNames, _NoUndefinedVariables.NoUndefinedVariables, _NoUnusedVariables.NoUnusedVariables, _KnownDirectives.KnownDirectives, _UniqueDirectivesPerLocation.UniqueDirectivesPerLocation, _KnownArgumentNames.KnownArgumentNames, _UniqueArgumentNames.UniqueArgumentNames, _ValuesOfCorrectType.ValuesOfCorrectType, _ProvidedRequiredArguments.ProvidedRequiredArguments, _VariablesInAllowedPosition.VariablesInAllowedPosition, _OverlappingFieldsCanBeMerged.OverlappingFieldsCanBeMerged, _UniqueInputFieldNames.UniqueInputFieldNames];
      exports.specifiedRules = specifiedRules;
      var specifiedSDLRules = [_LoneSchemaDefinition.LoneSchemaDefinition, _UniqueOperationTypes.UniqueOperationTypes, _UniqueTypeNames.UniqueTypeNames, _UniqueEnumValueNames.UniqueEnumValueNames, _UniqueFieldDefinitionNames.UniqueFieldDefinitionNames, _UniqueDirectiveNames.UniqueDirectiveNames, _KnownTypeNames.KnownTypeNames, _KnownDirectives.KnownDirectives, _UniqueDirectivesPerLocation.UniqueDirectivesPerLocation, _PossibleTypeExtensions.PossibleTypeExtensions, _KnownArgumentNames.KnownArgumentNamesOnDirectives, _UniqueArgumentNames.UniqueArgumentNames, _UniqueInputFieldNames.UniqueInputFieldNames, _ProvidedRequiredArguments.ProvidedRequiredArgumentsOnDirectives];
      exports.specifiedSDLRules = specifiedSDLRules;
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/ValidationContext.js
  var require_ValidationContext = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/ValidationContext.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.ValidationContext = exports.SDLValidationContext = exports.ASTValidationContext = void 0;
      var _visitor = require_visitor();
      var _kinds = require_kinds();
      var _TypeInfo = require_TypeInfo();
      function _inheritsLoose(subClass, superClass) {
        subClass.prototype = Object.create(superClass.prototype);
        subClass.prototype.constructor = subClass;
        subClass.__proto__ = superClass;
      }
      var ASTValidationContext = /* @__PURE__ */ function() {
        function ASTValidationContext2(ast) {
          this._ast = ast;
          this._errors = [];
          this._fragments = void 0;
          this._fragmentSpreads = /* @__PURE__ */ new Map();
          this._recursivelyReferencedFragments = /* @__PURE__ */ new Map();
        }
        var _proto = ASTValidationContext2.prototype;
        _proto.reportError = function reportError(error) {
          this._errors.push(error);
        };
        _proto.getErrors = function getErrors() {
          return this._errors;
        };
        _proto.getDocument = function getDocument() {
          return this._ast;
        };
        _proto.getFragment = function getFragment(name) {
          var fragments = this._fragments;
          if (!fragments) {
            this._fragments = fragments = this.getDocument().definitions.reduce(function(frags, statement) {
              if (statement.kind === _kinds.Kind.FRAGMENT_DEFINITION) {
                frags[statement.name.value] = statement;
              }
              return frags;
            }, /* @__PURE__ */ Object.create(null));
          }
          return fragments[name];
        };
        _proto.getFragmentSpreads = function getFragmentSpreads(node) {
          var spreads = this._fragmentSpreads.get(node);
          if (!spreads) {
            spreads = [];
            var setsToVisit = [node];
            while (setsToVisit.length !== 0) {
              var set = setsToVisit.pop();
              for (var i = 0; i < set.selections.length; i++) {
                var selection = set.selections[i];
                if (selection.kind === _kinds.Kind.FRAGMENT_SPREAD) {
                  spreads.push(selection);
                } else if (selection.selectionSet) {
                  setsToVisit.push(selection.selectionSet);
                }
              }
            }
            this._fragmentSpreads.set(node, spreads);
          }
          return spreads;
        };
        _proto.getRecursivelyReferencedFragments = function getRecursivelyReferencedFragments(operation) {
          var fragments = this._recursivelyReferencedFragments.get(operation);
          if (!fragments) {
            fragments = [];
            var collectedNames = /* @__PURE__ */ Object.create(null);
            var nodesToVisit = [operation.selectionSet];
            while (nodesToVisit.length !== 0) {
              var node = nodesToVisit.pop();
              var spreads = this.getFragmentSpreads(node);
              for (var i = 0; i < spreads.length; i++) {
                var fragName = spreads[i].name.value;
                if (collectedNames[fragName] !== true) {
                  collectedNames[fragName] = true;
                  var fragment = this.getFragment(fragName);
                  if (fragment) {
                    fragments.push(fragment);
                    nodesToVisit.push(fragment.selectionSet);
                  }
                }
              }
            }
            this._recursivelyReferencedFragments.set(operation, fragments);
          }
          return fragments;
        };
        return ASTValidationContext2;
      }();
      exports.ASTValidationContext = ASTValidationContext;
      var SDLValidationContext = /* @__PURE__ */ function(_ASTValidationContext) {
        _inheritsLoose(SDLValidationContext2, _ASTValidationContext);
        function SDLValidationContext2(ast, schema2) {
          var _this;
          _this = _ASTValidationContext.call(this, ast) || this;
          _this._schema = schema2;
          return _this;
        }
        var _proto2 = SDLValidationContext2.prototype;
        _proto2.getSchema = function getSchema() {
          return this._schema;
        };
        return SDLValidationContext2;
      }(ASTValidationContext);
      exports.SDLValidationContext = SDLValidationContext;
      var ValidationContext = /* @__PURE__ */ function(_ASTValidationContext2) {
        _inheritsLoose(ValidationContext2, _ASTValidationContext2);
        function ValidationContext2(schema2, ast, typeInfo) {
          var _this2;
          _this2 = _ASTValidationContext2.call(this, ast) || this;
          _this2._schema = schema2;
          _this2._typeInfo = typeInfo;
          _this2._variableUsages = /* @__PURE__ */ new Map();
          _this2._recursiveVariableUsages = /* @__PURE__ */ new Map();
          return _this2;
        }
        var _proto3 = ValidationContext2.prototype;
        _proto3.getSchema = function getSchema() {
          return this._schema;
        };
        _proto3.getVariableUsages = function getVariableUsages(node) {
          var usages = this._variableUsages.get(node);
          if (!usages) {
            var newUsages = [];
            var typeInfo = new _TypeInfo.TypeInfo(this._schema);
            (0, _visitor.visit)(node, (0, _visitor.visitWithTypeInfo)(typeInfo, {
              VariableDefinition: function VariableDefinition() {
                return false;
              },
              Variable: function Variable(variable) {
                newUsages.push({
                  node: variable,
                  type: typeInfo.getInputType(),
                  defaultValue: typeInfo.getDefaultValue()
                });
              }
            }));
            usages = newUsages;
            this._variableUsages.set(node, usages);
          }
          return usages;
        };
        _proto3.getRecursiveVariableUsages = function getRecursiveVariableUsages(operation) {
          var usages = this._recursiveVariableUsages.get(operation);
          if (!usages) {
            usages = this.getVariableUsages(operation);
            var fragments = this.getRecursivelyReferencedFragments(operation);
            for (var i = 0; i < fragments.length; i++) {
              Array.prototype.push.apply(usages, this.getVariableUsages(fragments[i]));
            }
            this._recursiveVariableUsages.set(operation, usages);
          }
          return usages;
        };
        _proto3.getType = function getType() {
          return this._typeInfo.getType();
        };
        _proto3.getParentType = function getParentType() {
          return this._typeInfo.getParentType();
        };
        _proto3.getInputType = function getInputType() {
          return this._typeInfo.getInputType();
        };
        _proto3.getParentInputType = function getParentInputType() {
          return this._typeInfo.getParentInputType();
        };
        _proto3.getFieldDef = function getFieldDef() {
          return this._typeInfo.getFieldDef();
        };
        _proto3.getDirective = function getDirective() {
          return this._typeInfo.getDirective();
        };
        _proto3.getArgument = function getArgument() {
          return this._typeInfo.getArgument();
        };
        return ValidationContext2;
      }(ASTValidationContext);
      exports.ValidationContext = ValidationContext;
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/validate.js
  var require_validate2 = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/validate.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.validate = validate;
      exports.validateSDL = validateSDL;
      exports.assertValidSDL = assertValidSDL;
      exports.assertValidSDLExtension = assertValidSDLExtension;
      var _invariant = _interopRequireDefault(require_invariant());
      var _visitor = require_visitor();
      var _validate = require_validate();
      var _TypeInfo = require_TypeInfo();
      var _specifiedRules = require_specifiedRules();
      var _ValidationContext = require_ValidationContext();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function validate(schema2, documentAST) {
        var rules = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : _specifiedRules.specifiedRules;
        var typeInfo = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : new _TypeInfo.TypeInfo(schema2);
        !documentAST ? (0, _invariant.default)(0, "Must provide document") : void 0;
        (0, _validate.assertValidSchema)(schema2);
        var context = new _ValidationContext.ValidationContext(schema2, documentAST, typeInfo);
        var visitor = (0, _visitor.visitInParallel)(rules.map(function(rule) {
          return rule(context);
        }));
        (0, _visitor.visit)(documentAST, (0, _visitor.visitWithTypeInfo)(typeInfo, visitor));
        return context.getErrors();
      }
      function validateSDL(documentAST, schemaToExtend) {
        var rules = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : _specifiedRules.specifiedSDLRules;
        var context = new _ValidationContext.SDLValidationContext(documentAST, schemaToExtend);
        var visitors = rules.map(function(rule) {
          return rule(context);
        });
        (0, _visitor.visit)(documentAST, (0, _visitor.visitInParallel)(visitors));
        return context.getErrors();
      }
      function assertValidSDL(documentAST) {
        var errors = validateSDL(documentAST);
        if (errors.length !== 0) {
          throw new Error(errors.map(function(error) {
            return error.message;
          }).join("\n\n"));
        }
      }
      function assertValidSDLExtension(documentAST, schema2) {
        var errors = validateSDL(documentAST, schema2);
        if (errors.length !== 0) {
          throw new Error(errors.map(function(error) {
            return error.message;
          }).join("\n\n"));
        }
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/isPromise.js
  var require_isPromise = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/isPromise.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = isPromise;
      function isPromise(value) {
        return Boolean(value && typeof value.then === "function");
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/memoize3.js
  var require_memoize3 = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/memoize3.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = memoize3;
      function memoize3(fn) {
        var cache0;
        function memoized(a1, a2, a3) {
          if (!cache0) {
            cache0 = /* @__PURE__ */ new WeakMap();
          }
          var cache1 = cache0.get(a1);
          var cache2;
          if (cache1) {
            cache2 = cache1.get(a2);
            if (cache2) {
              var cachedValue = cache2.get(a3);
              if (cachedValue !== void 0) {
                return cachedValue;
              }
            }
          } else {
            cache1 = /* @__PURE__ */ new WeakMap();
            cache0.set(a1, cache1);
          }
          if (!cache2) {
            cache2 = /* @__PURE__ */ new WeakMap();
            cache1.set(a2, cache2);
          }
          var newValue = fn.apply(this, arguments);
          cache2.set(a3, newValue);
          return newValue;
        }
        return memoized;
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/promiseForObject.js
  var require_promiseForObject = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/promiseForObject.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = promiseForObject;
      function promiseForObject(object) {
        var keys = Object.keys(object);
        var valuesAndPromises = keys.map(function(name) {
          return object[name];
        });
        return Promise.all(valuesAndPromises).then(function(values) {
          return values.reduce(function(resolvedObject, value, i) {
            resolvedObject[keys[i]] = value;
            return resolvedObject;
          }, /* @__PURE__ */ Object.create(null));
        });
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/promiseReduce.js
  var require_promiseReduce = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/jsutils/promiseReduce.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = promiseReduce;
      var _isPromise = _interopRequireDefault(require_isPromise());
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function promiseReduce(values, callback, initialValue) {
        return values.reduce(function(previous, value) {
          return (0, _isPromise.default)(previous) ? previous.then(function(resolved) {
            return callback(resolved, value);
          }) : callback(previous, value);
        }, initialValue);
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/getOperationRootType.js
  var require_getOperationRootType = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/getOperationRootType.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.getOperationRootType = getOperationRootType;
      var _GraphQLError = require_GraphQLError();
      function getOperationRootType(schema2, operation) {
        switch (operation.operation) {
          case "query":
            var queryType = schema2.getQueryType();
            if (!queryType) {
              throw new _GraphQLError.GraphQLError("Schema does not define the required query root type.", [operation]);
            }
            return queryType;
          case "mutation":
            var mutationType = schema2.getMutationType();
            if (!mutationType) {
              throw new _GraphQLError.GraphQLError("Schema is not configured for mutations.", [operation]);
            }
            return mutationType;
          case "subscription":
            var subscriptionType = schema2.getSubscriptionType();
            if (!subscriptionType) {
              throw new _GraphQLError.GraphQLError("Schema is not configured for subscriptions.", [operation]);
            }
            return subscriptionType;
          default:
            throw new _GraphQLError.GraphQLError("Can only have query, mutation and subscription operations.", [operation]);
        }
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/coerceValue.js
  var require_coerceValue = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/coerceValue.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.coerceValue = coerceValue;
      var _iterall = require_iterall();
      var _objectValues = _interopRequireDefault(require_objectValues());
      var _inspect = _interopRequireDefault(require_inspect());
      var _isInvalid = _interopRequireDefault(require_isInvalid());
      var _orList = _interopRequireDefault(require_orList());
      var _suggestionList = _interopRequireDefault(require_suggestionList());
      var _GraphQLError = require_GraphQLError();
      var _definition = require_definition();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function _typeof(obj) {
        if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
          _typeof = function _typeof2(obj2) {
            return typeof obj2;
          };
        } else {
          _typeof = function _typeof2(obj2) {
            return obj2 && typeof Symbol === "function" && obj2.constructor === Symbol && obj2 !== Symbol.prototype ? "symbol" : typeof obj2;
          };
        }
        return _typeof(obj);
      }
      function coerceValue(value, type, blameNode, path) {
        if ((0, _definition.isNonNullType)(type)) {
          if (value == null) {
            return ofErrors([coercionError("Expected non-nullable type ".concat((0, _inspect.default)(type), " not to be null"), blameNode, path)]);
          }
          return coerceValue(value, type.ofType, blameNode, path);
        }
        if (value == null) {
          return ofValue(null);
        }
        if ((0, _definition.isScalarType)(type)) {
          try {
            var parseResult = type.parseValue(value);
            if ((0, _isInvalid.default)(parseResult)) {
              return ofErrors([coercionError("Expected type ".concat(type.name), blameNode, path)]);
            }
            return ofValue(parseResult);
          } catch (error) {
            return ofErrors([coercionError("Expected type ".concat(type.name), blameNode, path, error.message, error)]);
          }
        }
        if ((0, _definition.isEnumType)(type)) {
          if (typeof value === "string") {
            var enumValue = type.getValue(value);
            if (enumValue) {
              return ofValue(enumValue.value);
            }
          }
          var suggestions = (0, _suggestionList.default)(String(value), type.getValues().map(function(enumValue2) {
            return enumValue2.name;
          }));
          var didYouMean = suggestions.length !== 0 ? "did you mean ".concat((0, _orList.default)(suggestions), "?") : void 0;
          return ofErrors([coercionError("Expected type ".concat(type.name), blameNode, path, didYouMean)]);
        }
        if ((0, _definition.isListType)(type)) {
          var itemType = type.ofType;
          if ((0, _iterall.isCollection)(value)) {
            var errors;
            var coercedValue = [];
            (0, _iterall.forEach)(value, function(itemValue, index) {
              var coercedItem2 = coerceValue(itemValue, itemType, blameNode, atPath(path, index));
              if (coercedItem2.errors) {
                errors = add(errors, coercedItem2.errors);
              } else if (!errors) {
                coercedValue.push(coercedItem2.value);
              }
            });
            return errors ? ofErrors(errors) : ofValue(coercedValue);
          }
          var coercedItem = coerceValue(value, itemType, blameNode);
          return coercedItem.errors ? coercedItem : ofValue([coercedItem.value]);
        }
        if ((0, _definition.isInputObjectType)(type)) {
          if (_typeof(value) !== "object") {
            return ofErrors([coercionError("Expected type ".concat(type.name, " to be an object"), blameNode, path)]);
          }
          var _errors;
          var _coercedValue = {};
          var fields = type.getFields();
          var _iteratorNormalCompletion = true;
          var _didIteratorError = false;
          var _iteratorError = void 0;
          try {
            for (var _iterator = (0, _objectValues.default)(fields)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
              var field = _step.value;
              var fieldValue = value[field.name];
              if ((0, _isInvalid.default)(fieldValue)) {
                if (!(0, _isInvalid.default)(field.defaultValue)) {
                  _coercedValue[field.name] = field.defaultValue;
                } else if ((0, _definition.isNonNullType)(field.type)) {
                  _errors = add(_errors, coercionError("Field ".concat(printPath(atPath(path, field.name)), " of required ") + "type ".concat((0, _inspect.default)(field.type), " was not provided"), blameNode));
                }
              } else {
                var coercedField = coerceValue(fieldValue, field.type, blameNode, atPath(path, field.name));
                if (coercedField.errors) {
                  _errors = add(_errors, coercedField.errors);
                } else if (!_errors) {
                  _coercedValue[field.name] = coercedField.value;
                }
              }
            }
          } catch (err) {
            _didIteratorError = true;
            _iteratorError = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
              }
            } finally {
              if (_didIteratorError) {
                throw _iteratorError;
              }
            }
          }
          var _arr = Object.keys(value);
          for (var _i = 0; _i < _arr.length; _i++) {
            var fieldName = _arr[_i];
            if (!fields[fieldName]) {
              var _suggestions = (0, _suggestionList.default)(fieldName, Object.keys(fields));
              var _didYouMean = _suggestions.length !== 0 ? "did you mean ".concat((0, _orList.default)(_suggestions), "?") : void 0;
              _errors = add(_errors, coercionError('Field "'.concat(fieldName, '" is not defined by type ').concat(type.name), blameNode, path, _didYouMean));
            }
          }
          return _errors ? ofErrors(_errors) : ofValue(_coercedValue);
        }
        throw new Error("Unexpected type: ".concat(type, "."));
      }
      function ofValue(value) {
        return {
          errors: void 0,
          value
        };
      }
      function ofErrors(errors) {
        return {
          errors,
          value: void 0
        };
      }
      function add(errors, moreErrors) {
        return (errors || []).concat(moreErrors);
      }
      function atPath(prev, key) {
        return {
          prev,
          key
        };
      }
      function coercionError(message, blameNode, path, subMessage, originalError) {
        var pathStr = printPath(path);
        return new _GraphQLError.GraphQLError(message + (pathStr ? " at " + pathStr : "") + (subMessage ? "; " + subMessage : "."), blameNode, void 0, void 0, void 0, originalError);
      }
      function printPath(path) {
        var pathStr = "";
        var currentPath = path;
        while (currentPath) {
          pathStr = (typeof currentPath.key === "string" ? "." + currentPath.key : "[" + String(currentPath.key) + "]") + pathStr;
          currentPath = currentPath.prev;
        }
        return pathStr ? "value" + pathStr : "";
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/valueFromAST.js
  var require_valueFromAST = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/valueFromAST.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.valueFromAST = valueFromAST;
      var _objectValues = _interopRequireDefault(require_objectValues());
      var _keyMap = _interopRequireDefault(require_keyMap());
      var _isInvalid = _interopRequireDefault(require_isInvalid());
      var _kinds = require_kinds();
      var _definition = require_definition();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function valueFromAST(valueNode, type, variables) {
        if (!valueNode) {
          return;
        }
        if ((0, _definition.isNonNullType)(type)) {
          if (valueNode.kind === _kinds.Kind.NULL) {
            return;
          }
          return valueFromAST(valueNode, type.ofType, variables);
        }
        if (valueNode.kind === _kinds.Kind.NULL) {
          return null;
        }
        if (valueNode.kind === _kinds.Kind.VARIABLE) {
          var variableName = valueNode.name.value;
          if (!variables || (0, _isInvalid.default)(variables[variableName])) {
            return;
          }
          var variableValue = variables[variableName];
          if (variableValue === null && (0, _definition.isNonNullType)(type)) {
            return;
          }
          return variableValue;
        }
        if ((0, _definition.isListType)(type)) {
          var itemType = type.ofType;
          if (valueNode.kind === _kinds.Kind.LIST) {
            var coercedValues = [];
            var itemNodes = valueNode.values;
            for (var i = 0; i < itemNodes.length; i++) {
              if (isMissingVariable(itemNodes[i], variables)) {
                if ((0, _definition.isNonNullType)(itemType)) {
                  return;
                }
                coercedValues.push(null);
              } else {
                var itemValue = valueFromAST(itemNodes[i], itemType, variables);
                if ((0, _isInvalid.default)(itemValue)) {
                  return;
                }
                coercedValues.push(itemValue);
              }
            }
            return coercedValues;
          }
          var coercedValue = valueFromAST(valueNode, itemType, variables);
          if ((0, _isInvalid.default)(coercedValue)) {
            return;
          }
          return [coercedValue];
        }
        if ((0, _definition.isInputObjectType)(type)) {
          if (valueNode.kind !== _kinds.Kind.OBJECT) {
            return;
          }
          var coercedObj = /* @__PURE__ */ Object.create(null);
          var fieldNodes = (0, _keyMap.default)(valueNode.fields, function(field2) {
            return field2.name.value;
          });
          var fields = (0, _objectValues.default)(type.getFields());
          for (var _i = 0; _i < fields.length; _i++) {
            var field = fields[_i];
            var fieldNode = fieldNodes[field.name];
            if (!fieldNode || isMissingVariable(fieldNode.value, variables)) {
              if (field.defaultValue !== void 0) {
                coercedObj[field.name] = field.defaultValue;
              } else if ((0, _definition.isNonNullType)(field.type)) {
                return;
              }
              continue;
            }
            var fieldValue = valueFromAST(fieldNode.value, field.type, variables);
            if ((0, _isInvalid.default)(fieldValue)) {
              return;
            }
            coercedObj[field.name] = fieldValue;
          }
          return coercedObj;
        }
        if ((0, _definition.isEnumType)(type)) {
          if (valueNode.kind !== _kinds.Kind.ENUM) {
            return;
          }
          var enumValue = type.getValue(valueNode.value);
          if (!enumValue) {
            return;
          }
          return enumValue.value;
        }
        if ((0, _definition.isScalarType)(type)) {
          var result;
          try {
            result = type.parseLiteral(valueNode, variables);
          } catch (_error) {
            return;
          }
          if ((0, _isInvalid.default)(result)) {
            return;
          }
          return result;
        }
        throw new Error("Unknown type: ".concat(type, "."));
      }
      function isMissingVariable(valueNode, variables) {
        return valueNode.kind === _kinds.Kind.VARIABLE && (!variables || (0, _isInvalid.default)(variables[valueNode.name.value]));
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/execution/values.js
  var require_values = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/execution/values.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.getVariableValues = getVariableValues;
      exports.getArgumentValues = getArgumentValues;
      exports.getDirectiveValues = getDirectiveValues;
      var _find = _interopRequireDefault(require_find());
      var _GraphQLError = require_GraphQLError();
      var _inspect = _interopRequireDefault(require_inspect());
      var _invariant = _interopRequireDefault(require_invariant());
      var _keyMap = _interopRequireDefault(require_keyMap());
      var _coerceValue = require_coerceValue();
      var _typeFromAST = require_typeFromAST();
      var _valueFromAST = require_valueFromAST();
      var _kinds = require_kinds();
      var _printer = require_printer();
      var _definition = require_definition();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function getVariableValues(schema2, varDefNodes, inputs) {
        var errors = [];
        var coercedValues = {};
        for (var i = 0; i < varDefNodes.length; i++) {
          var varDefNode = varDefNodes[i];
          var varName = varDefNode.variable.name.value;
          var varType = (0, _typeFromAST.typeFromAST)(schema2, varDefNode.type);
          if (!(0, _definition.isInputType)(varType)) {
            errors.push(new _GraphQLError.GraphQLError('Variable "$'.concat(varName, '" expected value of type ') + '"'.concat((0, _printer.print)(varDefNode.type), '" which cannot be used as an input type.'), [varDefNode.type]));
          } else {
            var hasValue = hasOwnProperty(inputs, varName);
            var value = hasValue ? inputs[varName] : void 0;
            if (!hasValue && varDefNode.defaultValue) {
              coercedValues[varName] = (0, _valueFromAST.valueFromAST)(varDefNode.defaultValue, varType);
            } else if ((!hasValue || value === null) && (0, _definition.isNonNullType)(varType)) {
              errors.push(new _GraphQLError.GraphQLError(hasValue ? 'Variable "$'.concat(varName, '" of non-null type ') + '"'.concat((0, _inspect.default)(varType), '" must not be null.') : 'Variable "$'.concat(varName, '" of required type ') + '"'.concat((0, _inspect.default)(varType), '" was not provided.'), [varDefNode]));
            } else if (hasValue) {
              if (value === null) {
                coercedValues[varName] = null;
              } else {
                var coerced = (0, _coerceValue.coerceValue)(value, varType, varDefNode);
                var coercionErrors = coerced.errors;
                if (coercionErrors) {
                  var _iteratorNormalCompletion = true;
                  var _didIteratorError = false;
                  var _iteratorError = void 0;
                  try {
                    for (var _iterator = coercionErrors[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
                      var error = _step.value;
                      error.message = 'Variable "$'.concat(varName, '" got invalid value ').concat((0, _inspect.default)(value), "; ") + error.message;
                    }
                  } catch (err) {
                    _didIteratorError = true;
                    _iteratorError = err;
                  } finally {
                    try {
                      if (!_iteratorNormalCompletion && _iterator.return != null) {
                        _iterator.return();
                      }
                    } finally {
                      if (_didIteratorError) {
                        throw _iteratorError;
                      }
                    }
                  }
                  errors.push.apply(errors, coercionErrors);
                } else {
                  coercedValues[varName] = coerced.value;
                }
              }
            }
          }
        }
        return errors.length === 0 ? {
          errors: void 0,
          coerced: coercedValues
        } : {
          errors,
          coerced: void 0
        };
      }
      function getArgumentValues(def, node, variableValues) {
        var coercedValues = {};
        var argDefs = def.args;
        var argNodes = node.arguments;
        if (!argDefs || !argNodes) {
          return coercedValues;
        }
        var argNodeMap = (0, _keyMap.default)(argNodes, function(arg) {
          return arg.name.value;
        });
        for (var i = 0; i < argDefs.length; i++) {
          var argDef = argDefs[i];
          var name = argDef.name;
          var argType = argDef.type;
          var argumentNode = argNodeMap[name];
          var hasValue = void 0;
          var isNull = void 0;
          if (argumentNode && argumentNode.value.kind === _kinds.Kind.VARIABLE) {
            var variableName = argumentNode.value.name.value;
            hasValue = variableValues && hasOwnProperty(variableValues, variableName);
            isNull = variableValues && variableValues[variableName] === null;
          } else {
            hasValue = argumentNode != null;
            isNull = argumentNode && argumentNode.value.kind === _kinds.Kind.NULL;
          }
          if (!hasValue && argDef.defaultValue !== void 0) {
            coercedValues[name] = argDef.defaultValue;
          } else if ((!hasValue || isNull) && (0, _definition.isNonNullType)(argType)) {
            if (isNull) {
              throw new _GraphQLError.GraphQLError('Argument "'.concat(name, '" of non-null type "').concat((0, _inspect.default)(argType), '" ') + "must not be null.", [argumentNode.value]);
            } else if (argumentNode && argumentNode.value.kind === _kinds.Kind.VARIABLE) {
              var _variableName = argumentNode.value.name.value;
              throw new _GraphQLError.GraphQLError('Argument "'.concat(name, '" of required type "').concat((0, _inspect.default)(argType), '" ') + 'was provided the variable "$'.concat(_variableName, '" ') + "which was not provided a runtime value.", [argumentNode.value]);
            } else {
              throw new _GraphQLError.GraphQLError('Argument "'.concat(name, '" of required type "').concat((0, _inspect.default)(argType), '" ') + "was not provided.", [node]);
            }
          } else if (hasValue) {
            if (argumentNode.value.kind === _kinds.Kind.NULL) {
              coercedValues[name] = null;
            } else if (argumentNode.value.kind === _kinds.Kind.VARIABLE) {
              var _variableName2 = argumentNode.value.name.value;
              !variableValues ? (0, _invariant.default)(0, "Must exist for hasValue to be true.") : void 0;
              coercedValues[name] = variableValues[_variableName2];
            } else {
              var valueNode = argumentNode.value;
              var coercedValue = (0, _valueFromAST.valueFromAST)(valueNode, argType, variableValues);
              if (coercedValue === void 0) {
                throw new _GraphQLError.GraphQLError('Argument "'.concat(name, '" has invalid value ').concat((0, _printer.print)(valueNode), "."), [argumentNode.value]);
              }
              coercedValues[name] = coercedValue;
            }
          }
        }
        return coercedValues;
      }
      function getDirectiveValues(directiveDef, node, variableValues) {
        var directiveNode = node.directives && (0, _find.default)(node.directives, function(directive) {
          return directive.name.value === directiveDef.name;
        });
        if (directiveNode) {
          return getArgumentValues(directiveDef, directiveNode, variableValues);
        }
      }
      function hasOwnProperty(obj, prop) {
        return Object.prototype.hasOwnProperty.call(obj, prop);
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/execution/execute.js
  var require_execute = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/execution/execute.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.execute = execute;
      exports.responsePathAsArray = responsePathAsArray;
      exports.addPath = addPath;
      exports.assertValidExecutionArguments = assertValidExecutionArguments;
      exports.buildExecutionContext = buildExecutionContext;
      exports.collectFields = collectFields;
      exports.buildResolveInfo = buildResolveInfo;
      exports.resolveFieldValueOrError = resolveFieldValueOrError;
      exports.getFieldDef = getFieldDef;
      exports.defaultFieldResolver = void 0;
      var _iterall = require_iterall();
      var _GraphQLError = require_GraphQLError();
      var _locatedError = require_locatedError();
      var _inspect = _interopRequireDefault(require_inspect());
      var _invariant = _interopRequireDefault(require_invariant());
      var _isInvalid = _interopRequireDefault(require_isInvalid());
      var _isNullish = _interopRequireDefault(require_isNullish());
      var _isPromise = _interopRequireDefault(require_isPromise());
      var _memoize = _interopRequireDefault(require_memoize3());
      var _promiseForObject = _interopRequireDefault(require_promiseForObject());
      var _promiseReduce = _interopRequireDefault(require_promiseReduce());
      var _getOperationRootType = require_getOperationRootType();
      var _typeFromAST = require_typeFromAST();
      var _kinds = require_kinds();
      var _values = require_values();
      var _definition = require_definition();
      var _introspection = require_introspection();
      var _directives = require_directives();
      var _validate = require_validate();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function _typeof(obj) {
        if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
          _typeof = function _typeof2(obj2) {
            return typeof obj2;
          };
        } else {
          _typeof = function _typeof2(obj2) {
            return obj2 && typeof Symbol === "function" && obj2.constructor === Symbol && obj2 !== Symbol.prototype ? "symbol" : typeof obj2;
          };
        }
        return _typeof(obj);
      }
      function execute(argsOrSchema, document, rootValue, contextValue, variableValues, operationName, fieldResolver) {
        return arguments.length === 1 ? executeImpl(argsOrSchema.schema, argsOrSchema.document, argsOrSchema.rootValue, argsOrSchema.contextValue, argsOrSchema.variableValues, argsOrSchema.operationName, argsOrSchema.fieldResolver) : executeImpl(argsOrSchema, document, rootValue, contextValue, variableValues, operationName, fieldResolver);
      }
      function executeImpl(schema2, document, rootValue, contextValue, variableValues, operationName, fieldResolver) {
        assertValidExecutionArguments(schema2, document, variableValues);
        var exeContext = buildExecutionContext(schema2, document, rootValue, contextValue, variableValues, operationName, fieldResolver);
        if (Array.isArray(exeContext)) {
          return {
            errors: exeContext
          };
        }
        var data = executeOperation(exeContext, exeContext.operation, rootValue);
        return buildResponse(exeContext, data);
      }
      function buildResponse(exeContext, data) {
        if ((0, _isPromise.default)(data)) {
          return data.then(function(resolved) {
            return buildResponse(exeContext, resolved);
          });
        }
        return exeContext.errors.length === 0 ? {
          data
        } : {
          errors: exeContext.errors,
          data
        };
      }
      function responsePathAsArray(path) {
        var flattened = [];
        var curr = path;
        while (curr) {
          flattened.push(curr.key);
          curr = curr.prev;
        }
        return flattened.reverse();
      }
      function addPath(prev, key) {
        return {
          prev,
          key
        };
      }
      function assertValidExecutionArguments(schema2, document, rawVariableValues) {
        !document ? (0, _invariant.default)(0, "Must provide document") : void 0;
        (0, _validate.assertValidSchema)(schema2);
        !(!rawVariableValues || _typeof(rawVariableValues) === "object") ? (0, _invariant.default)(0, "Variables must be provided as an Object where each property is a variable value. Perhaps look to see if an unparsed JSON string was provided.") : void 0;
      }
      function buildExecutionContext(schema2, document, rootValue, contextValue, rawVariableValues, operationName, fieldResolver) {
        var errors = [];
        var operation;
        var hasMultipleAssumedOperations = false;
        var fragments = /* @__PURE__ */ Object.create(null);
        for (var i = 0; i < document.definitions.length; i++) {
          var definition = document.definitions[i];
          switch (definition.kind) {
            case _kinds.Kind.OPERATION_DEFINITION:
              if (!operationName && operation) {
                hasMultipleAssumedOperations = true;
              } else if (!operationName || definition.name && definition.name.value === operationName) {
                operation = definition;
              }
              break;
            case _kinds.Kind.FRAGMENT_DEFINITION:
              fragments[definition.name.value] = definition;
              break;
          }
        }
        if (!operation) {
          if (operationName) {
            errors.push(new _GraphQLError.GraphQLError('Unknown operation named "'.concat(operationName, '".')));
          } else {
            errors.push(new _GraphQLError.GraphQLError("Must provide an operation."));
          }
        } else if (hasMultipleAssumedOperations) {
          errors.push(new _GraphQLError.GraphQLError("Must provide operation name if query contains multiple operations."));
        }
        var variableValues;
        if (operation) {
          var coercedVariableValues = (0, _values.getVariableValues)(schema2, operation.variableDefinitions || [], rawVariableValues || {});
          if (coercedVariableValues.errors) {
            errors.push.apply(errors, coercedVariableValues.errors);
          } else {
            variableValues = coercedVariableValues.coerced;
          }
        }
        if (errors.length !== 0) {
          return errors;
        }
        !operation ? (0, _invariant.default)(0, "Has operation if no errors.") : void 0;
        !variableValues ? (0, _invariant.default)(0, "Has variables if no errors.") : void 0;
        return {
          schema: schema2,
          fragments,
          rootValue,
          contextValue,
          operation,
          variableValues,
          fieldResolver: fieldResolver || defaultFieldResolver,
          errors
        };
      }
      function executeOperation(exeContext, operation, rootValue) {
        var type = (0, _getOperationRootType.getOperationRootType)(exeContext.schema, operation);
        var fields = collectFields(exeContext, type, operation.selectionSet, /* @__PURE__ */ Object.create(null), /* @__PURE__ */ Object.create(null));
        var path = void 0;
        try {
          var result = operation.operation === "mutation" ? executeFieldsSerially(exeContext, type, rootValue, path, fields) : executeFields(exeContext, type, rootValue, path, fields);
          if ((0, _isPromise.default)(result)) {
            return result.then(void 0, function(error) {
              exeContext.errors.push(error);
              return Promise.resolve(null);
            });
          }
          return result;
        } catch (error) {
          exeContext.errors.push(error);
          return null;
        }
      }
      function executeFieldsSerially(exeContext, parentType, sourceValue, path, fields) {
        return (0, _promiseReduce.default)(Object.keys(fields), function(results, responseName) {
          var fieldNodes = fields[responseName];
          var fieldPath = addPath(path, responseName);
          var result = resolveField(exeContext, parentType, sourceValue, fieldNodes, fieldPath);
          if (result === void 0) {
            return results;
          }
          if ((0, _isPromise.default)(result)) {
            return result.then(function(resolvedResult) {
              results[responseName] = resolvedResult;
              return results;
            });
          }
          results[responseName] = result;
          return results;
        }, /* @__PURE__ */ Object.create(null));
      }
      function executeFields(exeContext, parentType, sourceValue, path, fields) {
        var results = /* @__PURE__ */ Object.create(null);
        var containsPromise = false;
        for (var i = 0, keys = Object.keys(fields); i < keys.length; ++i) {
          var responseName = keys[i];
          var fieldNodes = fields[responseName];
          var fieldPath = addPath(path, responseName);
          var result = resolveField(exeContext, parentType, sourceValue, fieldNodes, fieldPath);
          if (result !== void 0) {
            results[responseName] = result;
            if (!containsPromise && (0, _isPromise.default)(result)) {
              containsPromise = true;
            }
          }
        }
        if (!containsPromise) {
          return results;
        }
        return (0, _promiseForObject.default)(results);
      }
      function collectFields(exeContext, runtimeType, selectionSet, fields, visitedFragmentNames) {
        for (var i = 0; i < selectionSet.selections.length; i++) {
          var selection = selectionSet.selections[i];
          switch (selection.kind) {
            case _kinds.Kind.FIELD:
              if (!shouldIncludeNode(exeContext, selection)) {
                continue;
              }
              var name = getFieldEntryKey(selection);
              if (!fields[name]) {
                fields[name] = [];
              }
              fields[name].push(selection);
              break;
            case _kinds.Kind.INLINE_FRAGMENT:
              if (!shouldIncludeNode(exeContext, selection) || !doesFragmentConditionMatch(exeContext, selection, runtimeType)) {
                continue;
              }
              collectFields(exeContext, runtimeType, selection.selectionSet, fields, visitedFragmentNames);
              break;
            case _kinds.Kind.FRAGMENT_SPREAD:
              var fragName = selection.name.value;
              if (visitedFragmentNames[fragName] || !shouldIncludeNode(exeContext, selection)) {
                continue;
              }
              visitedFragmentNames[fragName] = true;
              var fragment = exeContext.fragments[fragName];
              if (!fragment || !doesFragmentConditionMatch(exeContext, fragment, runtimeType)) {
                continue;
              }
              collectFields(exeContext, runtimeType, fragment.selectionSet, fields, visitedFragmentNames);
              break;
          }
        }
        return fields;
      }
      function shouldIncludeNode(exeContext, node) {
        var skip = (0, _values.getDirectiveValues)(_directives.GraphQLSkipDirective, node, exeContext.variableValues);
        if (skip && skip.if === true) {
          return false;
        }
        var include = (0, _values.getDirectiveValues)(_directives.GraphQLIncludeDirective, node, exeContext.variableValues);
        if (include && include.if === false) {
          return false;
        }
        return true;
      }
      function doesFragmentConditionMatch(exeContext, fragment, type) {
        var typeConditionNode = fragment.typeCondition;
        if (!typeConditionNode) {
          return true;
        }
        var conditionalType = (0, _typeFromAST.typeFromAST)(exeContext.schema, typeConditionNode);
        if (conditionalType === type) {
          return true;
        }
        if ((0, _definition.isAbstractType)(conditionalType)) {
          return exeContext.schema.isPossibleType(conditionalType, type);
        }
        return false;
      }
      function getFieldEntryKey(node) {
        return node.alias ? node.alias.value : node.name.value;
      }
      function resolveField(exeContext, parentType, source, fieldNodes, path) {
        var fieldNode = fieldNodes[0];
        var fieldName = fieldNode.name.value;
        var fieldDef = getFieldDef(exeContext.schema, parentType, fieldName);
        if (!fieldDef) {
          return;
        }
        var resolveFn = fieldDef.resolve || exeContext.fieldResolver;
        var info = buildResolveInfo(exeContext, fieldDef, fieldNodes, parentType, path);
        var result = resolveFieldValueOrError(exeContext, fieldDef, fieldNodes, resolveFn, source, info);
        return completeValueCatchingError(exeContext, fieldDef.type, fieldNodes, info, path, result);
      }
      function buildResolveInfo(exeContext, fieldDef, fieldNodes, parentType, path) {
        return {
          fieldName: fieldDef.name,
          fieldNodes,
          returnType: fieldDef.type,
          parentType,
          path,
          schema: exeContext.schema,
          fragments: exeContext.fragments,
          rootValue: exeContext.rootValue,
          operation: exeContext.operation,
          variableValues: exeContext.variableValues
        };
      }
      function resolveFieldValueOrError(exeContext, fieldDef, fieldNodes, resolveFn, source, info) {
        try {
          var args = (0, _values.getArgumentValues)(fieldDef, fieldNodes[0], exeContext.variableValues);
          var _contextValue = exeContext.contextValue;
          var result = resolveFn(source, args, _contextValue, info);
          return (0, _isPromise.default)(result) ? result.then(void 0, asErrorInstance) : result;
        } catch (error) {
          return asErrorInstance(error);
        }
      }
      function asErrorInstance(error) {
        return error instanceof Error ? error : new Error(error || void 0);
      }
      function completeValueCatchingError(exeContext, returnType, fieldNodes, info, path, result) {
        try {
          var completed;
          if ((0, _isPromise.default)(result)) {
            completed = result.then(function(resolved) {
              return completeValue(exeContext, returnType, fieldNodes, info, path, resolved);
            });
          } else {
            completed = completeValue(exeContext, returnType, fieldNodes, info, path, result);
          }
          if ((0, _isPromise.default)(completed)) {
            return completed.then(void 0, function(error) {
              return handleFieldError(error, fieldNodes, path, returnType, exeContext);
            });
          }
          return completed;
        } catch (error) {
          return handleFieldError(error, fieldNodes, path, returnType, exeContext);
        }
      }
      function handleFieldError(rawError, fieldNodes, path, returnType, exeContext) {
        var error = (0, _locatedError.locatedError)(asErrorInstance(rawError), fieldNodes, responsePathAsArray(path));
        if ((0, _definition.isNonNullType)(returnType)) {
          throw error;
        }
        exeContext.errors.push(error);
        return null;
      }
      function completeValue(exeContext, returnType, fieldNodes, info, path, result) {
        if (result instanceof Error) {
          throw result;
        }
        if ((0, _definition.isNonNullType)(returnType)) {
          var completed = completeValue(exeContext, returnType.ofType, fieldNodes, info, path, result);
          if (completed === null) {
            throw new Error("Cannot return null for non-nullable field ".concat(info.parentType.name, ".").concat(info.fieldName, "."));
          }
          return completed;
        }
        if ((0, _isNullish.default)(result)) {
          return null;
        }
        if ((0, _definition.isListType)(returnType)) {
          return completeListValue(exeContext, returnType, fieldNodes, info, path, result);
        }
        if ((0, _definition.isLeafType)(returnType)) {
          return completeLeafValue(returnType, result);
        }
        if ((0, _definition.isAbstractType)(returnType)) {
          return completeAbstractValue(exeContext, returnType, fieldNodes, info, path, result);
        }
        if ((0, _definition.isObjectType)(returnType)) {
          return completeObjectValue(exeContext, returnType, fieldNodes, info, path, result);
        }
        throw new Error('Cannot complete value of unexpected type "'.concat((0, _inspect.default)(returnType), '".'));
      }
      function completeListValue(exeContext, returnType, fieldNodes, info, path, result) {
        !(0, _iterall.isCollection)(result) ? (0, _invariant.default)(0, "Expected Iterable, but did not find one for field ".concat(info.parentType.name, ".").concat(info.fieldName, ".")) : void 0;
        var itemType = returnType.ofType;
        var containsPromise = false;
        var completedResults = [];
        (0, _iterall.forEach)(result, function(item, index) {
          var fieldPath = addPath(path, index);
          var completedItem = completeValueCatchingError(exeContext, itemType, fieldNodes, info, fieldPath, item);
          if (!containsPromise && (0, _isPromise.default)(completedItem)) {
            containsPromise = true;
          }
          completedResults.push(completedItem);
        });
        return containsPromise ? Promise.all(completedResults) : completedResults;
      }
      function completeLeafValue(returnType, result) {
        !returnType.serialize ? (0, _invariant.default)(0, "Missing serialize method on type") : void 0;
        var serializedResult = returnType.serialize(result);
        if ((0, _isInvalid.default)(serializedResult)) {
          throw new Error('Expected a value of type "'.concat((0, _inspect.default)(returnType), '" but ') + "received: ".concat((0, _inspect.default)(result)));
        }
        return serializedResult;
      }
      function completeAbstractValue(exeContext, returnType, fieldNodes, info, path, result) {
        var runtimeType = returnType.resolveType ? returnType.resolveType(result, exeContext.contextValue, info) : defaultResolveTypeFn(result, exeContext.contextValue, info, returnType);
        if ((0, _isPromise.default)(runtimeType)) {
          return runtimeType.then(function(resolvedRuntimeType) {
            return completeObjectValue(exeContext, ensureValidRuntimeType(resolvedRuntimeType, exeContext, returnType, fieldNodes, info, result), fieldNodes, info, path, result);
          });
        }
        return completeObjectValue(exeContext, ensureValidRuntimeType(runtimeType, exeContext, returnType, fieldNodes, info, result), fieldNodes, info, path, result);
      }
      function ensureValidRuntimeType(runtimeTypeOrName, exeContext, returnType, fieldNodes, info, result) {
        var runtimeType = typeof runtimeTypeOrName === "string" ? exeContext.schema.getType(runtimeTypeOrName) : runtimeTypeOrName;
        if (!(0, _definition.isObjectType)(runtimeType)) {
          throw new _GraphQLError.GraphQLError("Abstract type ".concat(returnType.name, " must resolve to an Object type at ") + "runtime for field ".concat(info.parentType.name, ".").concat(info.fieldName, " with ") + "value ".concat((0, _inspect.default)(result), ', received "').concat((0, _inspect.default)(runtimeType), '". ') + "Either the ".concat(returnType.name, ' type should provide a "resolveType" ') + 'function or each possible type should provide an "isTypeOf" function.', fieldNodes);
        }
        if (!exeContext.schema.isPossibleType(returnType, runtimeType)) {
          throw new _GraphQLError.GraphQLError('Runtime Object type "'.concat(runtimeType.name, '" is not a possible type ') + 'for "'.concat(returnType.name, '".'), fieldNodes);
        }
        return runtimeType;
      }
      function completeObjectValue(exeContext, returnType, fieldNodes, info, path, result) {
        if (returnType.isTypeOf) {
          var isTypeOf = returnType.isTypeOf(result, exeContext.contextValue, info);
          if ((0, _isPromise.default)(isTypeOf)) {
            return isTypeOf.then(function(resolvedIsTypeOf) {
              if (!resolvedIsTypeOf) {
                throw invalidReturnTypeError(returnType, result, fieldNodes);
              }
              return collectAndExecuteSubfields(exeContext, returnType, fieldNodes, path, result);
            });
          }
          if (!isTypeOf) {
            throw invalidReturnTypeError(returnType, result, fieldNodes);
          }
        }
        return collectAndExecuteSubfields(exeContext, returnType, fieldNodes, path, result);
      }
      function invalidReturnTypeError(returnType, result, fieldNodes) {
        return new _GraphQLError.GraphQLError('Expected value of type "'.concat(returnType.name, '" but got: ').concat((0, _inspect.default)(result), "."), fieldNodes);
      }
      function collectAndExecuteSubfields(exeContext, returnType, fieldNodes, path, result) {
        var subFieldNodes = collectSubfields(exeContext, returnType, fieldNodes);
        return executeFields(exeContext, returnType, result, path, subFieldNodes);
      }
      var collectSubfields = (0, _memoize.default)(_collectSubfields);
      function _collectSubfields(exeContext, returnType, fieldNodes) {
        var subFieldNodes = /* @__PURE__ */ Object.create(null);
        var visitedFragmentNames = /* @__PURE__ */ Object.create(null);
        for (var i = 0; i < fieldNodes.length; i++) {
          var selectionSet = fieldNodes[i].selectionSet;
          if (selectionSet) {
            subFieldNodes = collectFields(exeContext, returnType, selectionSet, subFieldNodes, visitedFragmentNames);
          }
        }
        return subFieldNodes;
      }
      function defaultResolveTypeFn(value, contextValue, info, abstractType) {
        if (value !== null && _typeof(value) === "object" && typeof value.__typename === "string") {
          return value.__typename;
        }
        var possibleTypes = info.schema.getPossibleTypes(abstractType);
        var promisedIsTypeOfResults = [];
        for (var i = 0; i < possibleTypes.length; i++) {
          var type = possibleTypes[i];
          if (type.isTypeOf) {
            var isTypeOfResult = type.isTypeOf(value, contextValue, info);
            if ((0, _isPromise.default)(isTypeOfResult)) {
              promisedIsTypeOfResults[i] = isTypeOfResult;
            } else if (isTypeOfResult) {
              return type;
            }
          }
        }
        if (promisedIsTypeOfResults.length) {
          return Promise.all(promisedIsTypeOfResults).then(function(isTypeOfResults) {
            for (var _i = 0; _i < isTypeOfResults.length; _i++) {
              if (isTypeOfResults[_i]) {
                return possibleTypes[_i];
              }
            }
          });
        }
      }
      var defaultFieldResolver = function defaultFieldResolver2(source, args, contextValue, info) {
        if (_typeof(source) === "object" || typeof source === "function") {
          var property = source[info.fieldName];
          if (typeof property === "function") {
            return source[info.fieldName](args, contextValue, info);
          }
          return property;
        }
      };
      exports.defaultFieldResolver = defaultFieldResolver;
      function getFieldDef(schema2, parentType, fieldName) {
        if (fieldName === _introspection.SchemaMetaFieldDef.name && schema2.getQueryType() === parentType) {
          return _introspection.SchemaMetaFieldDef;
        } else if (fieldName === _introspection.TypeMetaFieldDef.name && schema2.getQueryType() === parentType) {
          return _introspection.TypeMetaFieldDef;
        } else if (fieldName === _introspection.TypeNameMetaFieldDef.name) {
          return _introspection.TypeNameMetaFieldDef;
        }
        return parentType.getFields()[fieldName];
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/graphql.js
  var require_graphql = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/graphql.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.graphql = graphql2;
      exports.graphqlSync = graphqlSync;
      var _validate = require_validate();
      var _parser = require_parser();
      var _validate2 = require_validate2();
      var _execute = require_execute();
      function graphql2(argsOrSchema, source, rootValue, contextValue, variableValues, operationName, fieldResolver) {
        var _arguments = arguments;
        return new Promise(function(resolve) {
          return resolve(
            // Extract arguments from object args if provided.
            _arguments.length === 1 ? graphqlImpl(argsOrSchema.schema, argsOrSchema.source, argsOrSchema.rootValue, argsOrSchema.contextValue, argsOrSchema.variableValues, argsOrSchema.operationName, argsOrSchema.fieldResolver) : graphqlImpl(argsOrSchema, source, rootValue, contextValue, variableValues, operationName, fieldResolver)
          );
        });
      }
      function graphqlSync(argsOrSchema, source, rootValue, contextValue, variableValues, operationName, fieldResolver) {
        var result = arguments.length === 1 ? graphqlImpl(argsOrSchema.schema, argsOrSchema.source, argsOrSchema.rootValue, argsOrSchema.contextValue, argsOrSchema.variableValues, argsOrSchema.operationName, argsOrSchema.fieldResolver) : graphqlImpl(argsOrSchema, source, rootValue, contextValue, variableValues, operationName, fieldResolver);
        if (result.then) {
          throw new Error("GraphQL execution failed to complete synchronously.");
        }
        return result;
      }
      function graphqlImpl(schema2, source, rootValue, contextValue, variableValues, operationName, fieldResolver) {
        var schemaValidationErrors = (0, _validate.validateSchema)(schema2);
        if (schemaValidationErrors.length > 0) {
          return {
            errors: schemaValidationErrors
          };
        }
        var document;
        try {
          document = (0, _parser.parse)(source);
        } catch (syntaxError) {
          return {
            errors: [syntaxError]
          };
        }
        var validationErrors = (0, _validate2.validate)(schema2, document);
        if (validationErrors.length > 0) {
          return {
            errors: validationErrors
          };
        }
        return (0, _execute.execute)(schema2, document, rootValue, contextValue, variableValues, operationName, fieldResolver);
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/type/index.js
  var require_type = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/type/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "isSchema", {
        enumerable: true,
        get: function get() {
          return _schema.isSchema;
        }
      });
      Object.defineProperty(exports, "assertSchema", {
        enumerable: true,
        get: function get() {
          return _schema.assertSchema;
        }
      });
      Object.defineProperty(exports, "GraphQLSchema", {
        enumerable: true,
        get: function get() {
          return _schema.GraphQLSchema;
        }
      });
      Object.defineProperty(exports, "isType", {
        enumerable: true,
        get: function get() {
          return _definition.isType;
        }
      });
      Object.defineProperty(exports, "isScalarType", {
        enumerable: true,
        get: function get() {
          return _definition.isScalarType;
        }
      });
      Object.defineProperty(exports, "isObjectType", {
        enumerable: true,
        get: function get() {
          return _definition.isObjectType;
        }
      });
      Object.defineProperty(exports, "isInterfaceType", {
        enumerable: true,
        get: function get() {
          return _definition.isInterfaceType;
        }
      });
      Object.defineProperty(exports, "isUnionType", {
        enumerable: true,
        get: function get() {
          return _definition.isUnionType;
        }
      });
      Object.defineProperty(exports, "isEnumType", {
        enumerable: true,
        get: function get() {
          return _definition.isEnumType;
        }
      });
      Object.defineProperty(exports, "isInputObjectType", {
        enumerable: true,
        get: function get() {
          return _definition.isInputObjectType;
        }
      });
      Object.defineProperty(exports, "isListType", {
        enumerable: true,
        get: function get() {
          return _definition.isListType;
        }
      });
      Object.defineProperty(exports, "isNonNullType", {
        enumerable: true,
        get: function get() {
          return _definition.isNonNullType;
        }
      });
      Object.defineProperty(exports, "isInputType", {
        enumerable: true,
        get: function get() {
          return _definition.isInputType;
        }
      });
      Object.defineProperty(exports, "isOutputType", {
        enumerable: true,
        get: function get() {
          return _definition.isOutputType;
        }
      });
      Object.defineProperty(exports, "isLeafType", {
        enumerable: true,
        get: function get() {
          return _definition.isLeafType;
        }
      });
      Object.defineProperty(exports, "isCompositeType", {
        enumerable: true,
        get: function get() {
          return _definition.isCompositeType;
        }
      });
      Object.defineProperty(exports, "isAbstractType", {
        enumerable: true,
        get: function get() {
          return _definition.isAbstractType;
        }
      });
      Object.defineProperty(exports, "isWrappingType", {
        enumerable: true,
        get: function get() {
          return _definition.isWrappingType;
        }
      });
      Object.defineProperty(exports, "isNullableType", {
        enumerable: true,
        get: function get() {
          return _definition.isNullableType;
        }
      });
      Object.defineProperty(exports, "isNamedType", {
        enumerable: true,
        get: function get() {
          return _definition.isNamedType;
        }
      });
      Object.defineProperty(exports, "isRequiredArgument", {
        enumerable: true,
        get: function get() {
          return _definition.isRequiredArgument;
        }
      });
      Object.defineProperty(exports, "isRequiredInputField", {
        enumerable: true,
        get: function get() {
          return _definition.isRequiredInputField;
        }
      });
      Object.defineProperty(exports, "assertType", {
        enumerable: true,
        get: function get() {
          return _definition.assertType;
        }
      });
      Object.defineProperty(exports, "assertScalarType", {
        enumerable: true,
        get: function get() {
          return _definition.assertScalarType;
        }
      });
      Object.defineProperty(exports, "assertObjectType", {
        enumerable: true,
        get: function get() {
          return _definition.assertObjectType;
        }
      });
      Object.defineProperty(exports, "assertInterfaceType", {
        enumerable: true,
        get: function get() {
          return _definition.assertInterfaceType;
        }
      });
      Object.defineProperty(exports, "assertUnionType", {
        enumerable: true,
        get: function get() {
          return _definition.assertUnionType;
        }
      });
      Object.defineProperty(exports, "assertEnumType", {
        enumerable: true,
        get: function get() {
          return _definition.assertEnumType;
        }
      });
      Object.defineProperty(exports, "assertInputObjectType", {
        enumerable: true,
        get: function get() {
          return _definition.assertInputObjectType;
        }
      });
      Object.defineProperty(exports, "assertListType", {
        enumerable: true,
        get: function get() {
          return _definition.assertListType;
        }
      });
      Object.defineProperty(exports, "assertNonNullType", {
        enumerable: true,
        get: function get() {
          return _definition.assertNonNullType;
        }
      });
      Object.defineProperty(exports, "assertInputType", {
        enumerable: true,
        get: function get() {
          return _definition.assertInputType;
        }
      });
      Object.defineProperty(exports, "assertOutputType", {
        enumerable: true,
        get: function get() {
          return _definition.assertOutputType;
        }
      });
      Object.defineProperty(exports, "assertLeafType", {
        enumerable: true,
        get: function get() {
          return _definition.assertLeafType;
        }
      });
      Object.defineProperty(exports, "assertCompositeType", {
        enumerable: true,
        get: function get() {
          return _definition.assertCompositeType;
        }
      });
      Object.defineProperty(exports, "assertAbstractType", {
        enumerable: true,
        get: function get() {
          return _definition.assertAbstractType;
        }
      });
      Object.defineProperty(exports, "assertWrappingType", {
        enumerable: true,
        get: function get() {
          return _definition.assertWrappingType;
        }
      });
      Object.defineProperty(exports, "assertNullableType", {
        enumerable: true,
        get: function get() {
          return _definition.assertNullableType;
        }
      });
      Object.defineProperty(exports, "assertNamedType", {
        enumerable: true,
        get: function get() {
          return _definition.assertNamedType;
        }
      });
      Object.defineProperty(exports, "getNullableType", {
        enumerable: true,
        get: function get() {
          return _definition.getNullableType;
        }
      });
      Object.defineProperty(exports, "getNamedType", {
        enumerable: true,
        get: function get() {
          return _definition.getNamedType;
        }
      });
      Object.defineProperty(exports, "GraphQLScalarType", {
        enumerable: true,
        get: function get() {
          return _definition.GraphQLScalarType;
        }
      });
      Object.defineProperty(exports, "GraphQLObjectType", {
        enumerable: true,
        get: function get() {
          return _definition.GraphQLObjectType;
        }
      });
      Object.defineProperty(exports, "GraphQLInterfaceType", {
        enumerable: true,
        get: function get() {
          return _definition.GraphQLInterfaceType;
        }
      });
      Object.defineProperty(exports, "GraphQLUnionType", {
        enumerable: true,
        get: function get() {
          return _definition.GraphQLUnionType;
        }
      });
      Object.defineProperty(exports, "GraphQLEnumType", {
        enumerable: true,
        get: function get() {
          return _definition.GraphQLEnumType;
        }
      });
      Object.defineProperty(exports, "GraphQLInputObjectType", {
        enumerable: true,
        get: function get() {
          return _definition.GraphQLInputObjectType;
        }
      });
      Object.defineProperty(exports, "GraphQLList", {
        enumerable: true,
        get: function get() {
          return _definition.GraphQLList;
        }
      });
      Object.defineProperty(exports, "GraphQLNonNull", {
        enumerable: true,
        get: function get() {
          return _definition.GraphQLNonNull;
        }
      });
      Object.defineProperty(exports, "isDirective", {
        enumerable: true,
        get: function get() {
          return _directives.isDirective;
        }
      });
      Object.defineProperty(exports, "assertDirective", {
        enumerable: true,
        get: function get() {
          return _directives.assertDirective;
        }
      });
      Object.defineProperty(exports, "GraphQLDirective", {
        enumerable: true,
        get: function get() {
          return _directives.GraphQLDirective;
        }
      });
      Object.defineProperty(exports, "isSpecifiedDirective", {
        enumerable: true,
        get: function get() {
          return _directives.isSpecifiedDirective;
        }
      });
      Object.defineProperty(exports, "specifiedDirectives", {
        enumerable: true,
        get: function get() {
          return _directives.specifiedDirectives;
        }
      });
      Object.defineProperty(exports, "GraphQLIncludeDirective", {
        enumerable: true,
        get: function get() {
          return _directives.GraphQLIncludeDirective;
        }
      });
      Object.defineProperty(exports, "GraphQLSkipDirective", {
        enumerable: true,
        get: function get() {
          return _directives.GraphQLSkipDirective;
        }
      });
      Object.defineProperty(exports, "GraphQLDeprecatedDirective", {
        enumerable: true,
        get: function get() {
          return _directives.GraphQLDeprecatedDirective;
        }
      });
      Object.defineProperty(exports, "DEFAULT_DEPRECATION_REASON", {
        enumerable: true,
        get: function get() {
          return _directives.DEFAULT_DEPRECATION_REASON;
        }
      });
      Object.defineProperty(exports, "isSpecifiedScalarType", {
        enumerable: true,
        get: function get() {
          return _scalars.isSpecifiedScalarType;
        }
      });
      Object.defineProperty(exports, "specifiedScalarTypes", {
        enumerable: true,
        get: function get() {
          return _scalars.specifiedScalarTypes;
        }
      });
      Object.defineProperty(exports, "GraphQLInt", {
        enumerable: true,
        get: function get() {
          return _scalars.GraphQLInt;
        }
      });
      Object.defineProperty(exports, "GraphQLFloat", {
        enumerable: true,
        get: function get() {
          return _scalars.GraphQLFloat;
        }
      });
      Object.defineProperty(exports, "GraphQLString", {
        enumerable: true,
        get: function get() {
          return _scalars.GraphQLString;
        }
      });
      Object.defineProperty(exports, "GraphQLBoolean", {
        enumerable: true,
        get: function get() {
          return _scalars.GraphQLBoolean;
        }
      });
      Object.defineProperty(exports, "GraphQLID", {
        enumerable: true,
        get: function get() {
          return _scalars.GraphQLID;
        }
      });
      Object.defineProperty(exports, "TypeKind", {
        enumerable: true,
        get: function get() {
          return _introspection.TypeKind;
        }
      });
      Object.defineProperty(exports, "isIntrospectionType", {
        enumerable: true,
        get: function get() {
          return _introspection.isIntrospectionType;
        }
      });
      Object.defineProperty(exports, "introspectionTypes", {
        enumerable: true,
        get: function get() {
          return _introspection.introspectionTypes;
        }
      });
      Object.defineProperty(exports, "__Schema", {
        enumerable: true,
        get: function get() {
          return _introspection.__Schema;
        }
      });
      Object.defineProperty(exports, "__Directive", {
        enumerable: true,
        get: function get() {
          return _introspection.__Directive;
        }
      });
      Object.defineProperty(exports, "__DirectiveLocation", {
        enumerable: true,
        get: function get() {
          return _introspection.__DirectiveLocation;
        }
      });
      Object.defineProperty(exports, "__Type", {
        enumerable: true,
        get: function get() {
          return _introspection.__Type;
        }
      });
      Object.defineProperty(exports, "__Field", {
        enumerable: true,
        get: function get() {
          return _introspection.__Field;
        }
      });
      Object.defineProperty(exports, "__InputValue", {
        enumerable: true,
        get: function get() {
          return _introspection.__InputValue;
        }
      });
      Object.defineProperty(exports, "__EnumValue", {
        enumerable: true,
        get: function get() {
          return _introspection.__EnumValue;
        }
      });
      Object.defineProperty(exports, "__TypeKind", {
        enumerable: true,
        get: function get() {
          return _introspection.__TypeKind;
        }
      });
      Object.defineProperty(exports, "SchemaMetaFieldDef", {
        enumerable: true,
        get: function get() {
          return _introspection.SchemaMetaFieldDef;
        }
      });
      Object.defineProperty(exports, "TypeMetaFieldDef", {
        enumerable: true,
        get: function get() {
          return _introspection.TypeMetaFieldDef;
        }
      });
      Object.defineProperty(exports, "TypeNameMetaFieldDef", {
        enumerable: true,
        get: function get() {
          return _introspection.TypeNameMetaFieldDef;
        }
      });
      Object.defineProperty(exports, "validateSchema", {
        enumerable: true,
        get: function get() {
          return _validate.validateSchema;
        }
      });
      Object.defineProperty(exports, "assertValidSchema", {
        enumerable: true,
        get: function get() {
          return _validate.assertValidSchema;
        }
      });
      var _schema = require_schema();
      var _definition = require_definition();
      var _directives = require_directives();
      var _scalars = require_scalars();
      var _introspection = require_introspection();
      var _validate = require_validate();
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/language/index.js
  var require_language = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/language/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "getLocation", {
        enumerable: true,
        get: function get() {
          return _location.getLocation;
        }
      });
      Object.defineProperty(exports, "Kind", {
        enumerable: true,
        get: function get() {
          return _kinds.Kind;
        }
      });
      Object.defineProperty(exports, "createLexer", {
        enumerable: true,
        get: function get() {
          return _lexer.createLexer;
        }
      });
      Object.defineProperty(exports, "TokenKind", {
        enumerable: true,
        get: function get() {
          return _lexer.TokenKind;
        }
      });
      Object.defineProperty(exports, "parse", {
        enumerable: true,
        get: function get() {
          return _parser.parse;
        }
      });
      Object.defineProperty(exports, "parseValue", {
        enumerable: true,
        get: function get() {
          return _parser.parseValue;
        }
      });
      Object.defineProperty(exports, "parseType", {
        enumerable: true,
        get: function get() {
          return _parser.parseType;
        }
      });
      Object.defineProperty(exports, "print", {
        enumerable: true,
        get: function get() {
          return _printer.print;
        }
      });
      Object.defineProperty(exports, "Source", {
        enumerable: true,
        get: function get() {
          return _source.Source;
        }
      });
      Object.defineProperty(exports, "visit", {
        enumerable: true,
        get: function get() {
          return _visitor.visit;
        }
      });
      Object.defineProperty(exports, "visitInParallel", {
        enumerable: true,
        get: function get() {
          return _visitor.visitInParallel;
        }
      });
      Object.defineProperty(exports, "visitWithTypeInfo", {
        enumerable: true,
        get: function get() {
          return _visitor.visitWithTypeInfo;
        }
      });
      Object.defineProperty(exports, "getVisitFn", {
        enumerable: true,
        get: function get() {
          return _visitor.getVisitFn;
        }
      });
      Object.defineProperty(exports, "BREAK", {
        enumerable: true,
        get: function get() {
          return _visitor.BREAK;
        }
      });
      Object.defineProperty(exports, "isDefinitionNode", {
        enumerable: true,
        get: function get() {
          return _predicates.isDefinitionNode;
        }
      });
      Object.defineProperty(exports, "isExecutableDefinitionNode", {
        enumerable: true,
        get: function get() {
          return _predicates.isExecutableDefinitionNode;
        }
      });
      Object.defineProperty(exports, "isSelectionNode", {
        enumerable: true,
        get: function get() {
          return _predicates.isSelectionNode;
        }
      });
      Object.defineProperty(exports, "isValueNode", {
        enumerable: true,
        get: function get() {
          return _predicates.isValueNode;
        }
      });
      Object.defineProperty(exports, "isTypeNode", {
        enumerable: true,
        get: function get() {
          return _predicates.isTypeNode;
        }
      });
      Object.defineProperty(exports, "isTypeSystemDefinitionNode", {
        enumerable: true,
        get: function get() {
          return _predicates.isTypeSystemDefinitionNode;
        }
      });
      Object.defineProperty(exports, "isTypeDefinitionNode", {
        enumerable: true,
        get: function get() {
          return _predicates.isTypeDefinitionNode;
        }
      });
      Object.defineProperty(exports, "isTypeSystemExtensionNode", {
        enumerable: true,
        get: function get() {
          return _predicates.isTypeSystemExtensionNode;
        }
      });
      Object.defineProperty(exports, "isTypeExtensionNode", {
        enumerable: true,
        get: function get() {
          return _predicates.isTypeExtensionNode;
        }
      });
      Object.defineProperty(exports, "DirectiveLocation", {
        enumerable: true,
        get: function get() {
          return _directiveLocation.DirectiveLocation;
        }
      });
      var _location = require_location();
      var _kinds = require_kinds();
      var _lexer = require_lexer();
      var _parser = require_parser();
      var _printer = require_printer();
      var _source = require_source();
      var _visitor = require_visitor();
      var _predicates = require_predicates();
      var _directiveLocation = require_directiveLocation();
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/execution/index.js
  var require_execution = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/execution/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "execute", {
        enumerable: true,
        get: function get() {
          return _execute.execute;
        }
      });
      Object.defineProperty(exports, "defaultFieldResolver", {
        enumerable: true,
        get: function get() {
          return _execute.defaultFieldResolver;
        }
      });
      Object.defineProperty(exports, "responsePathAsArray", {
        enumerable: true,
        get: function get() {
          return _execute.responsePathAsArray;
        }
      });
      Object.defineProperty(exports, "getDirectiveValues", {
        enumerable: true,
        get: function get() {
          return _values.getDirectiveValues;
        }
      });
      var _execute = require_execute();
      var _values = require_values();
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/subscription/mapAsyncIterator.js
  var require_mapAsyncIterator = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/subscription/mapAsyncIterator.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.default = mapAsyncIterator;
      var _iterall = require_iterall();
      function _defineProperty(obj, key, value) {
        if (key in obj) {
          Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
        } else {
          obj[key] = value;
        }
        return obj;
      }
      function mapAsyncIterator(iterable, callback, rejectCallback) {
        var iterator = (0, _iterall.getAsyncIterator)(iterable);
        var $return;
        var abruptClose;
        if (typeof iterator.return === "function") {
          $return = iterator.return;
          abruptClose = function abruptClose2(error) {
            var rethrow = function rethrow2() {
              return Promise.reject(error);
            };
            return $return.call(iterator).then(rethrow, rethrow);
          };
        }
        function mapResult(result) {
          return result.done ? result : asyncMapValue(result.value, callback).then(iteratorResult, abruptClose);
        }
        var mapReject;
        if (rejectCallback) {
          var reject = rejectCallback;
          mapReject = function mapReject2(error) {
            return asyncMapValue(error, reject).then(iteratorResult, abruptClose);
          };
        }
        return _defineProperty({
          next: function next() {
            return iterator.next().then(mapResult, mapReject);
          },
          return: function _return() {
            return $return ? $return.call(iterator).then(mapResult, mapReject) : Promise.resolve({
              value: void 0,
              done: true
            });
          },
          throw: function _throw(error) {
            if (typeof iterator.throw === "function") {
              return iterator.throw(error).then(mapResult, mapReject);
            }
            return Promise.reject(error).catch(abruptClose);
          }
        }, _iterall.$$asyncIterator, function() {
          return this;
        });
      }
      function asyncMapValue(value, callback) {
        return new Promise(function(resolve) {
          return resolve(callback(value));
        });
      }
      function iteratorResult(value) {
        return {
          value,
          done: false
        };
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/subscription/subscribe.js
  var require_subscribe = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/subscription/subscribe.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.subscribe = subscribe;
      exports.createSourceEventStream = createSourceEventStream;
      var _iterall = require_iterall();
      var _inspect = _interopRequireDefault(require_inspect());
      var _GraphQLError = require_GraphQLError();
      var _locatedError = require_locatedError();
      var _execute = require_execute();
      var _mapAsyncIterator = _interopRequireDefault(require_mapAsyncIterator());
      var _getOperationRootType = require_getOperationRootType();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function subscribe(argsOrSchema, document, rootValue, contextValue, variableValues, operationName, fieldResolver, subscribeFieldResolver) {
        return arguments.length === 1 ? subscribeImpl(argsOrSchema.schema, argsOrSchema.document, argsOrSchema.rootValue, argsOrSchema.contextValue, argsOrSchema.variableValues, argsOrSchema.operationName, argsOrSchema.fieldResolver, argsOrSchema.subscribeFieldResolver) : subscribeImpl(argsOrSchema, document, rootValue, contextValue, variableValues, operationName, fieldResolver, subscribeFieldResolver);
      }
      function reportGraphQLError(error) {
        if (error instanceof _GraphQLError.GraphQLError) {
          return {
            errors: [error]
          };
        }
        throw error;
      }
      function subscribeImpl(schema2, document, rootValue, contextValue, variableValues, operationName, fieldResolver, subscribeFieldResolver) {
        var sourcePromise = createSourceEventStream(schema2, document, rootValue, contextValue, variableValues, operationName, subscribeFieldResolver);
        var mapSourceToResponse = function mapSourceToResponse2(payload) {
          return (0, _execute.execute)(schema2, document, payload, contextValue, variableValues, operationName, fieldResolver);
        };
        return sourcePromise.then(function(resultOrStream) {
          return (
            // Note: Flow can't refine isAsyncIterable, so explicit casts are used.
            (0, _iterall.isAsyncIterable)(resultOrStream) ? (0, _mapAsyncIterator.default)(resultOrStream, mapSourceToResponse, reportGraphQLError) : resultOrStream
          );
        }, reportGraphQLError);
      }
      function createSourceEventStream(schema2, document, rootValue, contextValue, variableValues, operationName, fieldResolver) {
        (0, _execute.assertValidExecutionArguments)(schema2, document, variableValues);
        try {
          var exeContext = (0, _execute.buildExecutionContext)(schema2, document, rootValue, contextValue, variableValues, operationName, fieldResolver);
          if (Array.isArray(exeContext)) {
            return Promise.resolve({
              errors: exeContext
            });
          }
          var type = (0, _getOperationRootType.getOperationRootType)(schema2, exeContext.operation);
          var fields = (0, _execute.collectFields)(exeContext, type, exeContext.operation.selectionSet, /* @__PURE__ */ Object.create(null), /* @__PURE__ */ Object.create(null));
          var responseNames = Object.keys(fields);
          var responseName = responseNames[0];
          var fieldNodes = fields[responseName];
          var fieldNode = fieldNodes[0];
          var fieldName = fieldNode.name.value;
          var fieldDef = (0, _execute.getFieldDef)(schema2, type, fieldName);
          if (!fieldDef) {
            throw new _GraphQLError.GraphQLError('The subscription field "'.concat(fieldName, '" is not defined.'), fieldNodes);
          }
          var resolveFn = fieldDef.subscribe || exeContext.fieldResolver;
          var path = (0, _execute.addPath)(void 0, responseName);
          var info = (0, _execute.buildResolveInfo)(exeContext, fieldDef, fieldNodes, type, path);
          var result = (0, _execute.resolveFieldValueOrError)(exeContext, fieldDef, fieldNodes, resolveFn, rootValue, info);
          return Promise.resolve(result).then(function(eventStream) {
            if (eventStream instanceof Error) {
              throw (0, _locatedError.locatedError)(eventStream, fieldNodes, (0, _execute.responsePathAsArray)(path));
            }
            if ((0, _iterall.isAsyncIterable)(eventStream)) {
              return eventStream;
            }
            throw new Error("Subscription field must return Async Iterable. Received: " + (0, _inspect.default)(eventStream));
          });
        } catch (error) {
          return Promise.reject(error);
        }
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/subscription/index.js
  var require_subscription = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/subscription/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "subscribe", {
        enumerable: true,
        get: function get() {
          return _subscribe.subscribe;
        }
      });
      Object.defineProperty(exports, "createSourceEventStream", {
        enumerable: true,
        get: function get() {
          return _subscribe.createSourceEventStream;
        }
      });
      var _subscribe = require_subscribe();
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/index.js
  var require_validation = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/validation/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "validate", {
        enumerable: true,
        get: function get() {
          return _validate.validate;
        }
      });
      Object.defineProperty(exports, "ValidationContext", {
        enumerable: true,
        get: function get() {
          return _ValidationContext.ValidationContext;
        }
      });
      Object.defineProperty(exports, "specifiedRules", {
        enumerable: true,
        get: function get() {
          return _specifiedRules.specifiedRules;
        }
      });
      Object.defineProperty(exports, "FieldsOnCorrectTypeRule", {
        enumerable: true,
        get: function get() {
          return _FieldsOnCorrectType.FieldsOnCorrectType;
        }
      });
      Object.defineProperty(exports, "FragmentsOnCompositeTypesRule", {
        enumerable: true,
        get: function get() {
          return _FragmentsOnCompositeTypes.FragmentsOnCompositeTypes;
        }
      });
      Object.defineProperty(exports, "KnownArgumentNamesRule", {
        enumerable: true,
        get: function get() {
          return _KnownArgumentNames.KnownArgumentNames;
        }
      });
      Object.defineProperty(exports, "KnownDirectivesRule", {
        enumerable: true,
        get: function get() {
          return _KnownDirectives.KnownDirectives;
        }
      });
      Object.defineProperty(exports, "KnownFragmentNamesRule", {
        enumerable: true,
        get: function get() {
          return _KnownFragmentNames.KnownFragmentNames;
        }
      });
      Object.defineProperty(exports, "KnownTypeNamesRule", {
        enumerable: true,
        get: function get() {
          return _KnownTypeNames.KnownTypeNames;
        }
      });
      Object.defineProperty(exports, "LoneAnonymousOperationRule", {
        enumerable: true,
        get: function get() {
          return _LoneAnonymousOperation.LoneAnonymousOperation;
        }
      });
      Object.defineProperty(exports, "NoFragmentCyclesRule", {
        enumerable: true,
        get: function get() {
          return _NoFragmentCycles.NoFragmentCycles;
        }
      });
      Object.defineProperty(exports, "NoUndefinedVariablesRule", {
        enumerable: true,
        get: function get() {
          return _NoUndefinedVariables.NoUndefinedVariables;
        }
      });
      Object.defineProperty(exports, "NoUnusedFragmentsRule", {
        enumerable: true,
        get: function get() {
          return _NoUnusedFragments.NoUnusedFragments;
        }
      });
      Object.defineProperty(exports, "NoUnusedVariablesRule", {
        enumerable: true,
        get: function get() {
          return _NoUnusedVariables.NoUnusedVariables;
        }
      });
      Object.defineProperty(exports, "OverlappingFieldsCanBeMergedRule", {
        enumerable: true,
        get: function get() {
          return _OverlappingFieldsCanBeMerged.OverlappingFieldsCanBeMerged;
        }
      });
      Object.defineProperty(exports, "PossibleFragmentSpreadsRule", {
        enumerable: true,
        get: function get() {
          return _PossibleFragmentSpreads.PossibleFragmentSpreads;
        }
      });
      Object.defineProperty(exports, "ProvidedRequiredArgumentsRule", {
        enumerable: true,
        get: function get() {
          return _ProvidedRequiredArguments.ProvidedRequiredArguments;
        }
      });
      Object.defineProperty(exports, "ScalarLeafsRule", {
        enumerable: true,
        get: function get() {
          return _ScalarLeafs.ScalarLeafs;
        }
      });
      Object.defineProperty(exports, "SingleFieldSubscriptionsRule", {
        enumerable: true,
        get: function get() {
          return _SingleFieldSubscriptions.SingleFieldSubscriptions;
        }
      });
      Object.defineProperty(exports, "UniqueArgumentNamesRule", {
        enumerable: true,
        get: function get() {
          return _UniqueArgumentNames.UniqueArgumentNames;
        }
      });
      Object.defineProperty(exports, "UniqueDirectivesPerLocationRule", {
        enumerable: true,
        get: function get() {
          return _UniqueDirectivesPerLocation.UniqueDirectivesPerLocation;
        }
      });
      Object.defineProperty(exports, "UniqueFragmentNamesRule", {
        enumerable: true,
        get: function get() {
          return _UniqueFragmentNames.UniqueFragmentNames;
        }
      });
      Object.defineProperty(exports, "UniqueInputFieldNamesRule", {
        enumerable: true,
        get: function get() {
          return _UniqueInputFieldNames.UniqueInputFieldNames;
        }
      });
      Object.defineProperty(exports, "UniqueOperationNamesRule", {
        enumerable: true,
        get: function get() {
          return _UniqueOperationNames.UniqueOperationNames;
        }
      });
      Object.defineProperty(exports, "UniqueVariableNamesRule", {
        enumerable: true,
        get: function get() {
          return _UniqueVariableNames.UniqueVariableNames;
        }
      });
      Object.defineProperty(exports, "ValuesOfCorrectTypeRule", {
        enumerable: true,
        get: function get() {
          return _ValuesOfCorrectType.ValuesOfCorrectType;
        }
      });
      Object.defineProperty(exports, "VariablesAreInputTypesRule", {
        enumerable: true,
        get: function get() {
          return _VariablesAreInputTypes.VariablesAreInputTypes;
        }
      });
      Object.defineProperty(exports, "VariablesInAllowedPositionRule", {
        enumerable: true,
        get: function get() {
          return _VariablesInAllowedPosition.VariablesInAllowedPosition;
        }
      });
      var _validate = require_validate2();
      var _ValidationContext = require_ValidationContext();
      var _specifiedRules = require_specifiedRules();
      var _FieldsOnCorrectType = require_FieldsOnCorrectType();
      var _FragmentsOnCompositeTypes = require_FragmentsOnCompositeTypes();
      var _KnownArgumentNames = require_KnownArgumentNames();
      var _KnownDirectives = require_KnownDirectives();
      var _KnownFragmentNames = require_KnownFragmentNames();
      var _KnownTypeNames = require_KnownTypeNames();
      var _LoneAnonymousOperation = require_LoneAnonymousOperation();
      var _NoFragmentCycles = require_NoFragmentCycles();
      var _NoUndefinedVariables = require_NoUndefinedVariables();
      var _NoUnusedFragments = require_NoUnusedFragments();
      var _NoUnusedVariables = require_NoUnusedVariables();
      var _OverlappingFieldsCanBeMerged = require_OverlappingFieldsCanBeMerged();
      var _PossibleFragmentSpreads = require_PossibleFragmentSpreads();
      var _ProvidedRequiredArguments = require_ProvidedRequiredArguments();
      var _ScalarLeafs = require_ScalarLeafs();
      var _SingleFieldSubscriptions = require_SingleFieldSubscriptions();
      var _UniqueArgumentNames = require_UniqueArgumentNames();
      var _UniqueDirectivesPerLocation = require_UniqueDirectivesPerLocation();
      var _UniqueFragmentNames = require_UniqueFragmentNames();
      var _UniqueInputFieldNames = require_UniqueInputFieldNames();
      var _UniqueOperationNames = require_UniqueOperationNames();
      var _UniqueVariableNames = require_UniqueVariableNames();
      var _ValuesOfCorrectType = require_ValuesOfCorrectType();
      var _VariablesAreInputTypes = require_VariablesAreInputTypes();
      var _VariablesInAllowedPosition = require_VariablesInAllowedPosition();
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/introspectionQuery.js
  var require_introspectionQuery = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/introspectionQuery.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.getIntrospectionQuery = getIntrospectionQuery;
      exports.introspectionQuery = void 0;
      function getIntrospectionQuery(options) {
        var descriptions = !(options && options.descriptions === false);
        return "\n    query IntrospectionQuery {\n      __schema {\n        queryType { name }\n        mutationType { name }\n        subscriptionType { name }\n        types {\n          ...FullType\n        }\n        directives {\n          name\n          ".concat(descriptions ? "description" : "", "\n          locations\n          args {\n            ...InputValue\n          }\n        }\n      }\n    }\n\n    fragment FullType on __Type {\n      kind\n      name\n      ").concat(descriptions ? "description" : "", "\n      fields(includeDeprecated: true) {\n        name\n        ").concat(descriptions ? "description" : "", "\n        args {\n          ...InputValue\n        }\n        type {\n          ...TypeRef\n        }\n        isDeprecated\n        deprecationReason\n      }\n      inputFields {\n        ...InputValue\n      }\n      interfaces {\n        ...TypeRef\n      }\n      enumValues(includeDeprecated: true) {\n        name\n        ").concat(descriptions ? "description" : "", "\n        isDeprecated\n        deprecationReason\n      }\n      possibleTypes {\n        ...TypeRef\n      }\n    }\n\n    fragment InputValue on __InputValue {\n      name\n      ").concat(descriptions ? "description" : "", "\n      type { ...TypeRef }\n      defaultValue\n    }\n\n    fragment TypeRef on __Type {\n      kind\n      name\n      ofType {\n        kind\n        name\n        ofType {\n          kind\n          name\n          ofType {\n            kind\n            name\n            ofType {\n              kind\n              name\n              ofType {\n                kind\n                name\n                ofType {\n                  kind\n                  name\n                  ofType {\n                    kind\n                    name\n                  }\n                }\n              }\n            }\n          }\n        }\n      }\n    }\n  ");
      }
      var introspectionQuery = getIntrospectionQuery();
      exports.introspectionQuery = introspectionQuery;
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/getOperationAST.js
  var require_getOperationAST = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/getOperationAST.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.getOperationAST = getOperationAST;
      var _kinds = require_kinds();
      function getOperationAST(documentAST, operationName) {
        var operation = null;
        for (var i = 0; i < documentAST.definitions.length; i++) {
          var definition = documentAST.definitions[i];
          if (definition.kind === _kinds.Kind.OPERATION_DEFINITION) {
            if (!operationName) {
              if (operation) {
                return null;
              }
              operation = definition;
            } else if (definition.name && definition.name.value === operationName) {
              return definition;
            }
          }
        }
        return operation;
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/introspectionFromSchema.js
  var require_introspectionFromSchema = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/introspectionFromSchema.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.introspectionFromSchema = introspectionFromSchema;
      var _invariant = _interopRequireDefault(require_invariant());
      var _introspectionQuery = require_introspectionQuery();
      var _execute = require_execute();
      var _parser = require_parser();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function introspectionFromSchema(schema2, options) {
        var queryAST = (0, _parser.parse)((0, _introspectionQuery.getIntrospectionQuery)(options));
        var result = (0, _execute.execute)(schema2, queryAST);
        !(!result.then && !result.errors && result.data) ? (0, _invariant.default)(0) : void 0;
        return result.data;
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/buildClientSchema.js
  var require_buildClientSchema = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/buildClientSchema.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.buildClientSchema = buildClientSchema;
      var _inspect = _interopRequireDefault(require_inspect());
      var _invariant = _interopRequireDefault(require_invariant());
      var _keyMap = _interopRequireDefault(require_keyMap());
      var _keyValMap = _interopRequireDefault(require_keyValMap());
      var _valueFromAST = require_valueFromAST();
      var _parser = require_parser();
      var _schema = require_schema();
      var _definition = require_definition();
      var _directives = require_directives();
      var _introspection = require_introspection();
      var _scalars = require_scalars();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function buildClientSchema(introspection, options) {
        var schemaIntrospection = introspection.__schema;
        var typeIntrospectionMap = (0, _keyMap.default)(schemaIntrospection.types, function(type) {
          return type.name;
        });
        var typeDefCache = (0, _keyMap.default)(_scalars.specifiedScalarTypes.concat(_introspection.introspectionTypes), function(type) {
          return type.name;
        });
        function getType(typeRef) {
          if (typeRef.kind === _introspection.TypeKind.LIST) {
            var itemRef = typeRef.ofType;
            if (!itemRef) {
              throw new Error("Decorated type deeper than introspection query.");
            }
            return (0, _definition.GraphQLList)(getType(itemRef));
          }
          if (typeRef.kind === _introspection.TypeKind.NON_NULL) {
            var nullableRef = typeRef.ofType;
            if (!nullableRef) {
              throw new Error("Decorated type deeper than introspection query.");
            }
            var nullableType = getType(nullableRef);
            return (0, _definition.GraphQLNonNull)((0, _definition.assertNullableType)(nullableType));
          }
          if (!typeRef.name) {
            throw new Error("Unknown type reference: " + (0, _inspect.default)(typeRef));
          }
          return getNamedType(typeRef.name);
        }
        function getNamedType(typeName) {
          if (typeDefCache[typeName]) {
            return typeDefCache[typeName];
          }
          var typeIntrospection = typeIntrospectionMap[typeName];
          if (!typeIntrospection) {
            throw new Error("Invalid or incomplete schema, unknown type: ".concat(typeName, ". Ensure ") + "that a full introspection query is used in order to build a client schema.");
          }
          var typeDef = buildType(typeIntrospection);
          typeDefCache[typeName] = typeDef;
          return typeDef;
        }
        function getInputType(typeRef) {
          var type = getType(typeRef);
          !(0, _definition.isInputType)(type) ? (0, _invariant.default)(0, "Introspection must provide input type for arguments, but received: " + (0, _inspect.default)(type) + ".") : void 0;
          return type;
        }
        function getOutputType(typeRef) {
          var type = getType(typeRef);
          !(0, _definition.isOutputType)(type) ? (0, _invariant.default)(0, "Introspection must provide output type for fields, but received: " + (0, _inspect.default)(type) + ".") : void 0;
          return type;
        }
        function getObjectType(typeRef) {
          var type = getType(typeRef);
          return (0, _definition.assertObjectType)(type);
        }
        function getInterfaceType(typeRef) {
          var type = getType(typeRef);
          return (0, _definition.assertInterfaceType)(type);
        }
        function buildType(type) {
          if (type && type.name && type.kind) {
            switch (type.kind) {
              case _introspection.TypeKind.SCALAR:
                return buildScalarDef(type);
              case _introspection.TypeKind.OBJECT:
                return buildObjectDef(type);
              case _introspection.TypeKind.INTERFACE:
                return buildInterfaceDef(type);
              case _introspection.TypeKind.UNION:
                return buildUnionDef(type);
              case _introspection.TypeKind.ENUM:
                return buildEnumDef(type);
              case _introspection.TypeKind.INPUT_OBJECT:
                return buildInputObjectDef(type);
            }
          }
          throw new Error("Invalid or incomplete introspection result. Ensure that a full introspection query is used in order to build a client schema:" + (0, _inspect.default)(type));
        }
        function buildScalarDef(scalarIntrospection) {
          return new _definition.GraphQLScalarType({
            name: scalarIntrospection.name,
            description: scalarIntrospection.description,
            serialize: function serialize(value) {
              return value;
            }
          });
        }
        function buildObjectDef(objectIntrospection) {
          if (!objectIntrospection.interfaces) {
            throw new Error("Introspection result missing interfaces: " + (0, _inspect.default)(objectIntrospection));
          }
          return new _definition.GraphQLObjectType({
            name: objectIntrospection.name,
            description: objectIntrospection.description,
            interfaces: function interfaces() {
              return objectIntrospection.interfaces.map(getInterfaceType);
            },
            fields: function fields() {
              return buildFieldDefMap(objectIntrospection);
            }
          });
        }
        function buildInterfaceDef(interfaceIntrospection) {
          return new _definition.GraphQLInterfaceType({
            name: interfaceIntrospection.name,
            description: interfaceIntrospection.description,
            fields: function fields() {
              return buildFieldDefMap(interfaceIntrospection);
            }
          });
        }
        function buildUnionDef(unionIntrospection) {
          if (!unionIntrospection.possibleTypes) {
            throw new Error("Introspection result missing possibleTypes: " + (0, _inspect.default)(unionIntrospection));
          }
          return new _definition.GraphQLUnionType({
            name: unionIntrospection.name,
            description: unionIntrospection.description,
            types: function types2() {
              return unionIntrospection.possibleTypes.map(getObjectType);
            }
          });
        }
        function buildEnumDef(enumIntrospection) {
          if (!enumIntrospection.enumValues) {
            throw new Error("Introspection result missing enumValues: " + (0, _inspect.default)(enumIntrospection));
          }
          return new _definition.GraphQLEnumType({
            name: enumIntrospection.name,
            description: enumIntrospection.description,
            values: (0, _keyValMap.default)(enumIntrospection.enumValues, function(valueIntrospection) {
              return valueIntrospection.name;
            }, function(valueIntrospection) {
              return {
                description: valueIntrospection.description,
                deprecationReason: valueIntrospection.deprecationReason
              };
            })
          });
        }
        function buildInputObjectDef(inputObjectIntrospection) {
          if (!inputObjectIntrospection.inputFields) {
            throw new Error("Introspection result missing inputFields: " + (0, _inspect.default)(inputObjectIntrospection));
          }
          return new _definition.GraphQLInputObjectType({
            name: inputObjectIntrospection.name,
            description: inputObjectIntrospection.description,
            fields: function fields() {
              return buildInputValueDefMap(inputObjectIntrospection.inputFields);
            }
          });
        }
        function buildFieldDefMap(typeIntrospection) {
          if (!typeIntrospection.fields) {
            throw new Error("Introspection result missing fields: " + (0, _inspect.default)(typeIntrospection));
          }
          return (0, _keyValMap.default)(typeIntrospection.fields, function(fieldIntrospection) {
            return fieldIntrospection.name;
          }, function(fieldIntrospection) {
            if (!fieldIntrospection.args) {
              throw new Error("Introspection result missing field args: " + (0, _inspect.default)(fieldIntrospection));
            }
            return {
              description: fieldIntrospection.description,
              deprecationReason: fieldIntrospection.deprecationReason,
              type: getOutputType(fieldIntrospection.type),
              args: buildInputValueDefMap(fieldIntrospection.args)
            };
          });
        }
        function buildInputValueDefMap(inputValueIntrospections) {
          return (0, _keyValMap.default)(inputValueIntrospections, function(inputValue) {
            return inputValue.name;
          }, buildInputValue);
        }
        function buildInputValue(inputValueIntrospection) {
          var type = getInputType(inputValueIntrospection.type);
          var defaultValue = inputValueIntrospection.defaultValue ? (0, _valueFromAST.valueFromAST)((0, _parser.parseValue)(inputValueIntrospection.defaultValue), type) : void 0;
          return {
            description: inputValueIntrospection.description,
            type,
            defaultValue
          };
        }
        function buildDirective(directiveIntrospection) {
          if (!directiveIntrospection.args) {
            throw new Error("Introspection result missing directive args: " + (0, _inspect.default)(directiveIntrospection));
          }
          if (!directiveIntrospection.locations) {
            throw new Error("Introspection result missing directive locations: " + (0, _inspect.default)(directiveIntrospection));
          }
          return new _directives.GraphQLDirective({
            name: directiveIntrospection.name,
            description: directiveIntrospection.description,
            locations: directiveIntrospection.locations.slice(),
            args: buildInputValueDefMap(directiveIntrospection.args)
          });
        }
        var types = schemaIntrospection.types.map(function(typeIntrospection) {
          return getNamedType(typeIntrospection.name);
        });
        var queryType = schemaIntrospection.queryType ? getObjectType(schemaIntrospection.queryType) : null;
        var mutationType = schemaIntrospection.mutationType ? getObjectType(schemaIntrospection.mutationType) : null;
        var subscriptionType = schemaIntrospection.subscriptionType ? getObjectType(schemaIntrospection.subscriptionType) : null;
        var directives = schemaIntrospection.directives ? schemaIntrospection.directives.map(buildDirective) : [];
        return new _schema.GraphQLSchema({
          query: queryType,
          mutation: mutationType,
          subscription: subscriptionType,
          types,
          directives,
          assumeValid: options && options.assumeValid,
          allowedLegacyNames: options && options.allowedLegacyNames
        });
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/buildASTSchema.js
  var require_buildASTSchema = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/buildASTSchema.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.buildASTSchema = buildASTSchema;
      exports.getDescription = getDescription;
      exports.buildSchema = buildSchema2;
      exports.ASTDefinitionBuilder = void 0;
      var _objectValues = _interopRequireDefault(require_objectValues());
      var _invariant = _interopRequireDefault(require_invariant());
      var _keyMap = _interopRequireDefault(require_keyMap());
      var _keyValMap = _interopRequireDefault(require_keyValMap());
      var _valueFromAST = require_valueFromAST();
      var _validate = require_validate2();
      var _blockStringValue = _interopRequireDefault(require_blockStringValue());
      var _lexer = require_lexer();
      var _parser = require_parser();
      var _values = require_values();
      var _kinds = require_kinds();
      var _predicates = require_predicates();
      var _definition = require_definition();
      var _directives = require_directives();
      var _introspection = require_introspection();
      var _scalars = require_scalars();
      var _schema = require_schema();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function buildASTSchema(documentAST, options) {
        !(documentAST && documentAST.kind === _kinds.Kind.DOCUMENT) ? (0, _invariant.default)(0, "Must provide valid Document AST") : void 0;
        if (!options || !(options.assumeValid || options.assumeValidSDL)) {
          (0, _validate.assertValidSDL)(documentAST);
        }
        var schemaDef;
        var nodeMap = /* @__PURE__ */ Object.create(null);
        var directiveDefs = [];
        var _iteratorNormalCompletion = true;
        var _didIteratorError = false;
        var _iteratorError = void 0;
        try {
          for (var _iterator = documentAST.definitions[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
            var def = _step.value;
            if (def.kind === _kinds.Kind.SCHEMA_DEFINITION) {
              schemaDef = def;
            } else if ((0, _predicates.isTypeDefinitionNode)(def)) {
              nodeMap[def.name.value] = def;
            } else if (def.kind === _kinds.Kind.DIRECTIVE_DEFINITION) {
              directiveDefs.push(def);
            }
          }
        } catch (err) {
          _didIteratorError = true;
          _iteratorError = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
              _iterator.return();
            }
          } finally {
            if (_didIteratorError) {
              throw _iteratorError;
            }
          }
        }
        var operationTypes = schemaDef ? getOperationTypes(schemaDef) : {
          query: nodeMap.Query,
          mutation: nodeMap.Mutation,
          subscription: nodeMap.Subscription
        };
        var definitionBuilder = new ASTDefinitionBuilder(nodeMap, options, function(typeName) {
          throw new Error('Type "'.concat(typeName, '" not found in document.'));
        });
        var directives = directiveDefs.map(function(def2) {
          return definitionBuilder.buildDirective(def2);
        });
        if (!directives.some(function(directive) {
          return directive.name === "skip";
        })) {
          directives.push(_directives.GraphQLSkipDirective);
        }
        if (!directives.some(function(directive) {
          return directive.name === "include";
        })) {
          directives.push(_directives.GraphQLIncludeDirective);
        }
        if (!directives.some(function(directive) {
          return directive.name === "deprecated";
        })) {
          directives.push(_directives.GraphQLDeprecatedDirective);
        }
        return new _schema.GraphQLSchema({
          query: operationTypes.query ? definitionBuilder.buildType(operationTypes.query) : null,
          mutation: operationTypes.mutation ? definitionBuilder.buildType(operationTypes.mutation) : null,
          subscription: operationTypes.subscription ? definitionBuilder.buildType(operationTypes.subscription) : null,
          types: (0, _objectValues.default)(nodeMap).map(function(node) {
            return definitionBuilder.buildType(node);
          }),
          directives,
          astNode: schemaDef,
          assumeValid: options && options.assumeValid,
          allowedLegacyNames: options && options.allowedLegacyNames
        });
        function getOperationTypes(schema2) {
          var opTypes = {};
          var _iteratorNormalCompletion2 = true;
          var _didIteratorError2 = false;
          var _iteratorError2 = void 0;
          try {
            for (var _iterator2 = schema2.operationTypes[Symbol.iterator](), _step2; !(_iteratorNormalCompletion2 = (_step2 = _iterator2.next()).done); _iteratorNormalCompletion2 = true) {
              var operationType = _step2.value;
              opTypes[operationType.operation] = operationType.type;
            }
          } catch (err) {
            _didIteratorError2 = true;
            _iteratorError2 = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion2 && _iterator2.return != null) {
                _iterator2.return();
              }
            } finally {
              if (_didIteratorError2) {
                throw _iteratorError2;
              }
            }
          }
          return opTypes;
        }
      }
      var ASTDefinitionBuilder = /* @__PURE__ */ function() {
        function ASTDefinitionBuilder2(typeDefinitionsMap, options, resolveType) {
          this._typeDefinitionsMap = typeDefinitionsMap;
          this._options = options;
          this._resolveType = resolveType;
          this._cache = (0, _keyMap.default)(_scalars.specifiedScalarTypes.concat(_introspection.introspectionTypes), function(type) {
            return type.name;
          });
        }
        var _proto = ASTDefinitionBuilder2.prototype;
        _proto.buildType = function buildType(node) {
          var typeName = node.name.value;
          if (!this._cache[typeName]) {
            if (node.kind === _kinds.Kind.NAMED_TYPE) {
              var defNode = this._typeDefinitionsMap[typeName];
              this._cache[typeName] = defNode ? this._makeSchemaDef(defNode) : this._resolveType(node.name.value);
            } else {
              this._cache[typeName] = this._makeSchemaDef(node);
            }
          }
          return this._cache[typeName];
        };
        _proto._buildWrappedType = function _buildWrappedType(typeNode) {
          if (typeNode.kind === _kinds.Kind.LIST_TYPE) {
            return (0, _definition.GraphQLList)(this._buildWrappedType(typeNode.type));
          }
          if (typeNode.kind === _kinds.Kind.NON_NULL_TYPE) {
            return (0, _definition.GraphQLNonNull)(
              // Note: GraphQLNonNull constructor validates this type
              this._buildWrappedType(typeNode.type)
            );
          }
          return this.buildType(typeNode);
        };
        _proto.buildDirective = function buildDirective(directive) {
          var _this = this;
          var locations = directive.locations.map(function(_ref) {
            var value = _ref.value;
            return value;
          });
          return new _directives.GraphQLDirective({
            name: directive.name.value,
            description: getDescription(directive, this._options),
            locations,
            args: keyByNameNode(directive.arguments || [], function(arg) {
              return _this.buildArg(arg);
            }),
            astNode: directive
          });
        };
        _proto.buildField = function buildField(field) {
          var _this2 = this;
          return {
            // Note: While this could make assertions to get the correctly typed
            // value, that would throw immediately while type system validation
            // with validateSchema() will produce more actionable results.
            type: this._buildWrappedType(field.type),
            description: getDescription(field, this._options),
            args: keyByNameNode(field.arguments || [], function(arg) {
              return _this2.buildArg(arg);
            }),
            deprecationReason: getDeprecationReason(field),
            astNode: field
          };
        };
        _proto.buildArg = function buildArg(value) {
          var type = this._buildWrappedType(value.type);
          return {
            type,
            description: getDescription(value, this._options),
            defaultValue: (0, _valueFromAST.valueFromAST)(value.defaultValue, type),
            astNode: value
          };
        };
        _proto.buildInputField = function buildInputField(value) {
          var type = this._buildWrappedType(value.type);
          return {
            type,
            description: getDescription(value, this._options),
            defaultValue: (0, _valueFromAST.valueFromAST)(value.defaultValue, type),
            astNode: value
          };
        };
        _proto.buildEnumValue = function buildEnumValue(value) {
          return {
            description: getDescription(value, this._options),
            deprecationReason: getDeprecationReason(value),
            astNode: value
          };
        };
        _proto._makeSchemaDef = function _makeSchemaDef(astNode) {
          switch (astNode.kind) {
            case _kinds.Kind.OBJECT_TYPE_DEFINITION:
              return this._makeTypeDef(astNode);
            case _kinds.Kind.INTERFACE_TYPE_DEFINITION:
              return this._makeInterfaceDef(astNode);
            case _kinds.Kind.ENUM_TYPE_DEFINITION:
              return this._makeEnumDef(astNode);
            case _kinds.Kind.UNION_TYPE_DEFINITION:
              return this._makeUnionDef(astNode);
            case _kinds.Kind.SCALAR_TYPE_DEFINITION:
              return this._makeScalarDef(astNode);
            case _kinds.Kind.INPUT_OBJECT_TYPE_DEFINITION:
              return this._makeInputObjectDef(astNode);
            default:
              throw new Error('Type kind "'.concat(astNode.kind, '" not supported.'));
          }
        };
        _proto._makeTypeDef = function _makeTypeDef(astNode) {
          var _this3 = this;
          var interfaceNodes = astNode.interfaces;
          var fieldNodes = astNode.fields;
          var interfaces = interfaceNodes && interfaceNodes.length > 0 ? function() {
            return interfaceNodes.map(function(ref) {
              return _this3.buildType(ref);
            });
          } : [];
          var fields = fieldNodes && fieldNodes.length > 0 ? function() {
            return keyByNameNode(fieldNodes, function(field) {
              return _this3.buildField(field);
            });
          } : /* @__PURE__ */ Object.create(null);
          return new _definition.GraphQLObjectType({
            name: astNode.name.value,
            description: getDescription(astNode, this._options),
            interfaces,
            fields,
            astNode
          });
        };
        _proto._makeInterfaceDef = function _makeInterfaceDef(astNode) {
          var _this4 = this;
          var fieldNodes = astNode.fields;
          var fields = fieldNodes && fieldNodes.length > 0 ? function() {
            return keyByNameNode(fieldNodes, function(field) {
              return _this4.buildField(field);
            });
          } : /* @__PURE__ */ Object.create(null);
          return new _definition.GraphQLInterfaceType({
            name: astNode.name.value,
            description: getDescription(astNode, this._options),
            fields,
            astNode
          });
        };
        _proto._makeEnumDef = function _makeEnumDef(astNode) {
          var _this5 = this;
          var valueNodes = astNode.values || [];
          return new _definition.GraphQLEnumType({
            name: astNode.name.value,
            description: getDescription(astNode, this._options),
            values: keyByNameNode(valueNodes, function(value) {
              return _this5.buildEnumValue(value);
            }),
            astNode
          });
        };
        _proto._makeUnionDef = function _makeUnionDef(astNode) {
          var _this6 = this;
          var typeNodes = astNode.types;
          var types = typeNodes && typeNodes.length > 0 ? function() {
            return typeNodes.map(function(ref) {
              return _this6.buildType(ref);
            });
          } : [];
          return new _definition.GraphQLUnionType({
            name: astNode.name.value,
            description: getDescription(astNode, this._options),
            types,
            astNode
          });
        };
        _proto._makeScalarDef = function _makeScalarDef(astNode) {
          return new _definition.GraphQLScalarType({
            name: astNode.name.value,
            description: getDescription(astNode, this._options),
            astNode,
            serialize: function serialize(value) {
              return value;
            }
          });
        };
        _proto._makeInputObjectDef = function _makeInputObjectDef(def) {
          var _this7 = this;
          var fields = def.fields;
          return new _definition.GraphQLInputObjectType({
            name: def.name.value,
            description: getDescription(def, this._options),
            fields: fields ? function() {
              return keyByNameNode(fields, function(field) {
                return _this7.buildInputField(field);
              });
            } : /* @__PURE__ */ Object.create(null),
            astNode: def
          });
        };
        return ASTDefinitionBuilder2;
      }();
      exports.ASTDefinitionBuilder = ASTDefinitionBuilder;
      function keyByNameNode(list, valFn) {
        return (0, _keyValMap.default)(list, function(_ref2) {
          var name = _ref2.name;
          return name.value;
        }, valFn);
      }
      function getDeprecationReason(node) {
        var deprecated = (0, _values.getDirectiveValues)(_directives.GraphQLDeprecatedDirective, node);
        return deprecated && deprecated.reason;
      }
      function getDescription(node, options) {
        if (node.description) {
          return node.description.value;
        }
        if (options && options.commentDescriptions) {
          var rawValue = getLeadingCommentBlock(node);
          if (rawValue !== void 0) {
            return (0, _blockStringValue.default)("\n" + rawValue);
          }
        }
      }
      function getLeadingCommentBlock(node) {
        var loc = node.loc;
        if (!loc) {
          return;
        }
        var comments = [];
        var token = loc.startToken.prev;
        while (token && token.kind === _lexer.TokenKind.COMMENT && token.next && token.prev && token.line + 1 === token.next.line && token.line !== token.prev.line) {
          var value = String(token.value);
          comments.push(value);
          token = token.prev;
        }
        return comments.reverse().join("\n");
      }
      function buildSchema2(source, options) {
        return buildASTSchema((0, _parser.parse)(source, options), options);
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/extendSchema.js
  var require_extendSchema = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/extendSchema.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.extendSchema = extendSchema;
      var _objectValues = _interopRequireDefault(require_objectValues());
      var _invariant = _interopRequireDefault(require_invariant());
      var _mapValue = _interopRequireDefault(require_mapValue());
      var _keyValMap = _interopRequireDefault(require_keyValMap());
      var _buildASTSchema = require_buildASTSchema();
      var _validate = require_validate2();
      var _schema = require_schema();
      var _introspection = require_introspection();
      var _scalars = require_scalars();
      var _definition = require_definition();
      var _directives = require_directives();
      var _kinds = require_kinds();
      var _predicates = require_predicates();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function _objectSpread(target) {
        for (var i = 1; i < arguments.length; i++) {
          var source = arguments[i] != null ? arguments[i] : {};
          var ownKeys = Object.keys(source);
          if (typeof Object.getOwnPropertySymbols === "function") {
            ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
              return Object.getOwnPropertyDescriptor(source, sym).enumerable;
            }));
          }
          ownKeys.forEach(function(key) {
            _defineProperty(target, key, source[key]);
          });
        }
        return target;
      }
      function _defineProperty(obj, key, value) {
        if (key in obj) {
          Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
        } else {
          obj[key] = value;
        }
        return obj;
      }
      function extendSchema(schema2, documentAST, options) {
        (0, _schema.assertSchema)(schema2);
        !(documentAST && documentAST.kind === _kinds.Kind.DOCUMENT) ? (0, _invariant.default)(0, "Must provide valid Document AST") : void 0;
        if (!options || !(options.assumeValid || options.assumeValidSDL)) {
          (0, _validate.assertValidSDLExtension)(documentAST, schema2);
        }
        var typeDefinitionMap = /* @__PURE__ */ Object.create(null);
        var typeExtensionsMap = /* @__PURE__ */ Object.create(null);
        var directiveDefinitions = [];
        var schemaDef;
        var schemaExtensions = [];
        var _iteratorNormalCompletion = true;
        var _didIteratorError = false;
        var _iteratorError = void 0;
        try {
          for (var _iterator = documentAST.definitions[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
            var def = _step.value;
            if (def.kind === _kinds.Kind.SCHEMA_DEFINITION) {
              schemaDef = def;
            } else if (def.kind === _kinds.Kind.SCHEMA_EXTENSION) {
              schemaExtensions.push(def);
            } else if ((0, _predicates.isTypeDefinitionNode)(def)) {
              var typeName = def.name.value;
              typeDefinitionMap[typeName] = def;
            } else if ((0, _predicates.isTypeExtensionNode)(def)) {
              var extendedTypeName = def.name.value;
              var existingTypeExtensions = typeExtensionsMap[extendedTypeName];
              typeExtensionsMap[extendedTypeName] = existingTypeExtensions ? existingTypeExtensions.concat([def]) : [def];
            } else if (def.kind === _kinds.Kind.DIRECTIVE_DEFINITION) {
              directiveDefinitions.push(def);
            }
          }
        } catch (err) {
          _didIteratorError = true;
          _iteratorError = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion && _iterator.return != null) {
              _iterator.return();
            }
          } finally {
            if (_didIteratorError) {
              throw _iteratorError;
            }
          }
        }
        if (Object.keys(typeExtensionsMap).length === 0 && Object.keys(typeDefinitionMap).length === 0 && directiveDefinitions.length === 0 && schemaExtensions.length === 0 && !schemaDef) {
          return schema2;
        }
        var astBuilder = new _buildASTSchema.ASTDefinitionBuilder(typeDefinitionMap, options, function(typeName2) {
          var existingType = schema2.getType(typeName2);
          !existingType ? (0, _invariant.default)(0, 'Unknown type: "'.concat(typeName2, '".')) : void 0;
          return extendNamedType(existingType);
        });
        var extendTypeCache = /* @__PURE__ */ Object.create(null);
        var operationTypes = {
          query: extendMaybeNamedType(schema2.getQueryType()),
          mutation: extendMaybeNamedType(schema2.getMutationType()),
          subscription: extendMaybeNamedType(schema2.getSubscriptionType())
        };
        if (schemaDef) {
          var _iteratorNormalCompletion2 = true;
          var _didIteratorError2 = false;
          var _iteratorError2 = void 0;
          try {
            for (var _iterator2 = schemaDef.operationTypes[Symbol.iterator](), _step2; !(_iteratorNormalCompletion2 = (_step2 = _iterator2.next()).done); _iteratorNormalCompletion2 = true) {
              var _ref2 = _step2.value;
              var operation = _ref2.operation;
              var type = _ref2.type;
              operationTypes[operation] = astBuilder.buildType(type);
            }
          } catch (err) {
            _didIteratorError2 = true;
            _iteratorError2 = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion2 && _iterator2.return != null) {
                _iterator2.return();
              }
            } finally {
              if (_didIteratorError2) {
                throw _iteratorError2;
              }
            }
          }
        }
        for (var _i = 0; _i < schemaExtensions.length; _i++) {
          var schemaExtension = schemaExtensions[_i];
          if (schemaExtension.operationTypes) {
            var _iteratorNormalCompletion14 = true;
            var _didIteratorError14 = false;
            var _iteratorError14 = void 0;
            try {
              for (var _iterator14 = schemaExtension.operationTypes[Symbol.iterator](), _step14; !(_iteratorNormalCompletion14 = (_step14 = _iterator14.next()).done); _iteratorNormalCompletion14 = true) {
                var _ref4 = _step14.value;
                var _operation = _ref4.operation;
                var _type = _ref4.type;
                operationTypes[_operation] = astBuilder.buildType(_type);
              }
            } catch (err) {
              _didIteratorError14 = true;
              _iteratorError14 = err;
            } finally {
              try {
                if (!_iteratorNormalCompletion14 && _iterator14.return != null) {
                  _iterator14.return();
                }
              } finally {
                if (_didIteratorError14) {
                  throw _iteratorError14;
                }
              }
            }
          }
        }
        var schemaExtensionASTNodes = schemaExtensions ? schema2.extensionASTNodes ? schema2.extensionASTNodes.concat(schemaExtensions) : schemaExtensions : schema2.extensionASTNodes;
        var types = [].concat((0, _objectValues.default)(schema2.getTypeMap()).map(function(type2) {
          return extendNamedType(type2);
        }), (0, _objectValues.default)(typeDefinitionMap).map(function(type2) {
          return astBuilder.buildType(type2);
        }));
        var allowedLegacyNames = schema2.__allowedLegacyNames.concat(options && options.allowedLegacyNames || []);
        return new _schema.GraphQLSchema(_objectSpread({}, operationTypes, {
          types,
          directives: getMergedDirectives(),
          astNode: schema2.astNode,
          extensionASTNodes: schemaExtensionASTNodes,
          allowedLegacyNames
        }));
        function getMergedDirectives() {
          var existingDirectives = schema2.getDirectives().map(extendDirective);
          !existingDirectives ? (0, _invariant.default)(0, "schema must have default directives") : void 0;
          return existingDirectives.concat(directiveDefinitions.map(function(node) {
            return astBuilder.buildDirective(node);
          }));
        }
        function extendMaybeNamedType(type2) {
          return type2 ? extendNamedType(type2) : null;
        }
        function extendNamedType(type2) {
          if ((0, _introspection.isIntrospectionType)(type2) || (0, _scalars.isSpecifiedScalarType)(type2)) {
            return type2;
          }
          var name = type2.name;
          if (!extendTypeCache[name]) {
            if ((0, _definition.isScalarType)(type2)) {
              extendTypeCache[name] = extendScalarType(type2);
            } else if ((0, _definition.isObjectType)(type2)) {
              extendTypeCache[name] = extendObjectType(type2);
            } else if ((0, _definition.isInterfaceType)(type2)) {
              extendTypeCache[name] = extendInterfaceType(type2);
            } else if ((0, _definition.isUnionType)(type2)) {
              extendTypeCache[name] = extendUnionType(type2);
            } else if ((0, _definition.isEnumType)(type2)) {
              extendTypeCache[name] = extendEnumType(type2);
            } else if ((0, _definition.isInputObjectType)(type2)) {
              extendTypeCache[name] = extendInputObjectType(type2);
            }
          }
          return extendTypeCache[name];
        }
        function extendDirective(directive) {
          return new _directives.GraphQLDirective({
            name: directive.name,
            description: directive.description,
            locations: directive.locations,
            args: extendArgs(directive.args),
            astNode: directive.astNode
          });
        }
        function extendInputObjectType(type2) {
          var name = type2.name;
          var extensionASTNodes = typeExtensionsMap[name] ? type2.extensionASTNodes ? type2.extensionASTNodes.concat(typeExtensionsMap[name]) : typeExtensionsMap[name] : type2.extensionASTNodes;
          return new _definition.GraphQLInputObjectType({
            name,
            description: type2.description,
            fields: function fields() {
              return extendInputFieldMap(type2);
            },
            astNode: type2.astNode,
            extensionASTNodes
          });
        }
        function extendInputFieldMap(type2) {
          var newFieldMap = (0, _mapValue.default)(type2.getFields(), function(field2) {
            return {
              description: field2.description,
              type: extendType(field2.type),
              defaultValue: field2.defaultValue,
              astNode: field2.astNode
            };
          });
          var extensions = typeExtensionsMap[type2.name];
          if (extensions) {
            var _iteratorNormalCompletion3 = true;
            var _didIteratorError3 = false;
            var _iteratorError3 = void 0;
            try {
              for (var _iterator3 = extensions[Symbol.iterator](), _step3; !(_iteratorNormalCompletion3 = (_step3 = _iterator3.next()).done); _iteratorNormalCompletion3 = true) {
                var extension = _step3.value;
                var _iteratorNormalCompletion4 = true;
                var _didIteratorError4 = false;
                var _iteratorError4 = void 0;
                try {
                  for (var _iterator4 = extension.fields[Symbol.iterator](), _step4; !(_iteratorNormalCompletion4 = (_step4 = _iterator4.next()).done); _iteratorNormalCompletion4 = true) {
                    var field = _step4.value;
                    newFieldMap[field.name.value] = astBuilder.buildInputField(field);
                  }
                } catch (err) {
                  _didIteratorError4 = true;
                  _iteratorError4 = err;
                } finally {
                  try {
                    if (!_iteratorNormalCompletion4 && _iterator4.return != null) {
                      _iterator4.return();
                    }
                  } finally {
                    if (_didIteratorError4) {
                      throw _iteratorError4;
                    }
                  }
                }
              }
            } catch (err) {
              _didIteratorError3 = true;
              _iteratorError3 = err;
            } finally {
              try {
                if (!_iteratorNormalCompletion3 && _iterator3.return != null) {
                  _iterator3.return();
                }
              } finally {
                if (_didIteratorError3) {
                  throw _iteratorError3;
                }
              }
            }
          }
          return newFieldMap;
        }
        function extendEnumType(type2) {
          var name = type2.name;
          var extensionASTNodes = typeExtensionsMap[name] ? type2.extensionASTNodes ? type2.extensionASTNodes.concat(typeExtensionsMap[name]) : typeExtensionsMap[name] : type2.extensionASTNodes;
          return new _definition.GraphQLEnumType({
            name,
            description: type2.description,
            values: extendValueMap(type2),
            astNode: type2.astNode,
            extensionASTNodes
          });
        }
        function extendValueMap(type2) {
          var newValueMap = /* @__PURE__ */ Object.create(null);
          var _iteratorNormalCompletion5 = true;
          var _didIteratorError5 = false;
          var _iteratorError5 = void 0;
          try {
            for (var _iterator5 = type2.getValues()[Symbol.iterator](), _step5; !(_iteratorNormalCompletion5 = (_step5 = _iterator5.next()).done); _iteratorNormalCompletion5 = true) {
              var _value = _step5.value;
              newValueMap[_value.name] = {
                description: _value.description,
                value: _value.value,
                deprecationReason: _value.deprecationReason,
                astNode: _value.astNode
              };
            }
          } catch (err) {
            _didIteratorError5 = true;
            _iteratorError5 = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion5 && _iterator5.return != null) {
                _iterator5.return();
              }
            } finally {
              if (_didIteratorError5) {
                throw _iteratorError5;
              }
            }
          }
          var extensions = typeExtensionsMap[type2.name];
          if (extensions) {
            var _iteratorNormalCompletion6 = true;
            var _didIteratorError6 = false;
            var _iteratorError6 = void 0;
            try {
              for (var _iterator6 = extensions[Symbol.iterator](), _step6; !(_iteratorNormalCompletion6 = (_step6 = _iterator6.next()).done); _iteratorNormalCompletion6 = true) {
                var extension = _step6.value;
                var _iteratorNormalCompletion7 = true;
                var _didIteratorError7 = false;
                var _iteratorError7 = void 0;
                try {
                  for (var _iterator7 = extension.values[Symbol.iterator](), _step7; !(_iteratorNormalCompletion7 = (_step7 = _iterator7.next()).done); _iteratorNormalCompletion7 = true) {
                    var value = _step7.value;
                    newValueMap[value.name.value] = astBuilder.buildEnumValue(value);
                  }
                } catch (err) {
                  _didIteratorError7 = true;
                  _iteratorError7 = err;
                } finally {
                  try {
                    if (!_iteratorNormalCompletion7 && _iterator7.return != null) {
                      _iterator7.return();
                    }
                  } finally {
                    if (_didIteratorError7) {
                      throw _iteratorError7;
                    }
                  }
                }
              }
            } catch (err) {
              _didIteratorError6 = true;
              _iteratorError6 = err;
            } finally {
              try {
                if (!_iteratorNormalCompletion6 && _iterator6.return != null) {
                  _iterator6.return();
                }
              } finally {
                if (_didIteratorError6) {
                  throw _iteratorError6;
                }
              }
            }
          }
          return newValueMap;
        }
        function extendScalarType(type2) {
          var name = type2.name;
          var extensionASTNodes = typeExtensionsMap[name] ? type2.extensionASTNodes ? type2.extensionASTNodes.concat(typeExtensionsMap[name]) : typeExtensionsMap[name] : type2.extensionASTNodes;
          return new _definition.GraphQLScalarType({
            name,
            description: type2.description,
            astNode: type2.astNode,
            extensionASTNodes,
            serialize: type2.serialize,
            parseValue: type2.parseValue,
            parseLiteral: type2.parseLiteral
          });
        }
        function extendObjectType(type2) {
          var name = type2.name;
          var extensionASTNodes = typeExtensionsMap[name] ? type2.extensionASTNodes ? type2.extensionASTNodes.concat(typeExtensionsMap[name]) : typeExtensionsMap[name] : type2.extensionASTNodes;
          return new _definition.GraphQLObjectType({
            name,
            description: type2.description,
            interfaces: function interfaces() {
              return extendImplementedInterfaces(type2);
            },
            fields: function fields() {
              return extendFieldMap(type2);
            },
            astNode: type2.astNode,
            extensionASTNodes,
            isTypeOf: type2.isTypeOf
          });
        }
        function extendArgs(args) {
          return (0, _keyValMap.default)(args, function(arg) {
            return arg.name;
          }, function(arg) {
            return {
              type: extendType(arg.type),
              defaultValue: arg.defaultValue,
              description: arg.description,
              astNode: arg.astNode
            };
          });
        }
        function extendInterfaceType(type2) {
          var name = type2.name;
          var extensionASTNodes = typeExtensionsMap[name] ? type2.extensionASTNodes ? type2.extensionASTNodes.concat(typeExtensionsMap[name]) : typeExtensionsMap[name] : type2.extensionASTNodes;
          return new _definition.GraphQLInterfaceType({
            name: type2.name,
            description: type2.description,
            fields: function fields() {
              return extendFieldMap(type2);
            },
            astNode: type2.astNode,
            extensionASTNodes,
            resolveType: type2.resolveType
          });
        }
        function extendUnionType(type2) {
          var name = type2.name;
          var extensionASTNodes = typeExtensionsMap[name] ? type2.extensionASTNodes ? type2.extensionASTNodes.concat(typeExtensionsMap[name]) : typeExtensionsMap[name] : type2.extensionASTNodes;
          return new _definition.GraphQLUnionType({
            name,
            description: type2.description,
            types: function types2() {
              return extendPossibleTypes(type2);
            },
            astNode: type2.astNode,
            resolveType: type2.resolveType,
            extensionASTNodes
          });
        }
        function extendPossibleTypes(type2) {
          var possibleTypes = type2.getTypes().map(extendNamedType);
          var extensions = typeExtensionsMap[type2.name];
          if (extensions) {
            var _iteratorNormalCompletion8 = true;
            var _didIteratorError8 = false;
            var _iteratorError8 = void 0;
            try {
              for (var _iterator8 = extensions[Symbol.iterator](), _step8; !(_iteratorNormalCompletion8 = (_step8 = _iterator8.next()).done); _iteratorNormalCompletion8 = true) {
                var extension = _step8.value;
                var _iteratorNormalCompletion9 = true;
                var _didIteratorError9 = false;
                var _iteratorError9 = void 0;
                try {
                  for (var _iterator9 = extension.types[Symbol.iterator](), _step9; !(_iteratorNormalCompletion9 = (_step9 = _iterator9.next()).done); _iteratorNormalCompletion9 = true) {
                    var namedType = _step9.value;
                    possibleTypes.push(astBuilder.buildType(namedType));
                  }
                } catch (err) {
                  _didIteratorError9 = true;
                  _iteratorError9 = err;
                } finally {
                  try {
                    if (!_iteratorNormalCompletion9 && _iterator9.return != null) {
                      _iterator9.return();
                    }
                  } finally {
                    if (_didIteratorError9) {
                      throw _iteratorError9;
                    }
                  }
                }
              }
            } catch (err) {
              _didIteratorError8 = true;
              _iteratorError8 = err;
            } finally {
              try {
                if (!_iteratorNormalCompletion8 && _iterator8.return != null) {
                  _iterator8.return();
                }
              } finally {
                if (_didIteratorError8) {
                  throw _iteratorError8;
                }
              }
            }
          }
          return possibleTypes;
        }
        function extendImplementedInterfaces(type2) {
          var interfaces = type2.getInterfaces().map(extendNamedType);
          var extensions = typeExtensionsMap[type2.name];
          if (extensions) {
            var _iteratorNormalCompletion10 = true;
            var _didIteratorError10 = false;
            var _iteratorError10 = void 0;
            try {
              for (var _iterator10 = extensions[Symbol.iterator](), _step10; !(_iteratorNormalCompletion10 = (_step10 = _iterator10.next()).done); _iteratorNormalCompletion10 = true) {
                var extension = _step10.value;
                var _iteratorNormalCompletion11 = true;
                var _didIteratorError11 = false;
                var _iteratorError11 = void 0;
                try {
                  for (var _iterator11 = extension.interfaces[Symbol.iterator](), _step11; !(_iteratorNormalCompletion11 = (_step11 = _iterator11.next()).done); _iteratorNormalCompletion11 = true) {
                    var namedType = _step11.value;
                    interfaces.push(astBuilder.buildType(namedType));
                  }
                } catch (err) {
                  _didIteratorError11 = true;
                  _iteratorError11 = err;
                } finally {
                  try {
                    if (!_iteratorNormalCompletion11 && _iterator11.return != null) {
                      _iterator11.return();
                    }
                  } finally {
                    if (_didIteratorError11) {
                      throw _iteratorError11;
                    }
                  }
                }
              }
            } catch (err) {
              _didIteratorError10 = true;
              _iteratorError10 = err;
            } finally {
              try {
                if (!_iteratorNormalCompletion10 && _iterator10.return != null) {
                  _iterator10.return();
                }
              } finally {
                if (_didIteratorError10) {
                  throw _iteratorError10;
                }
              }
            }
          }
          return interfaces;
        }
        function extendFieldMap(type2) {
          var newFieldMap = (0, _mapValue.default)(type2.getFields(), function(field2) {
            return {
              description: field2.description,
              deprecationReason: field2.deprecationReason,
              type: extendType(field2.type),
              args: extendArgs(field2.args),
              astNode: field2.astNode,
              resolve: field2.resolve
            };
          });
          var extensions = typeExtensionsMap[type2.name];
          if (extensions) {
            var _iteratorNormalCompletion12 = true;
            var _didIteratorError12 = false;
            var _iteratorError12 = void 0;
            try {
              for (var _iterator12 = extensions[Symbol.iterator](), _step12; !(_iteratorNormalCompletion12 = (_step12 = _iterator12.next()).done); _iteratorNormalCompletion12 = true) {
                var extension = _step12.value;
                var _iteratorNormalCompletion13 = true;
                var _didIteratorError13 = false;
                var _iteratorError13 = void 0;
                try {
                  for (var _iterator13 = extension.fields[Symbol.iterator](), _step13; !(_iteratorNormalCompletion13 = (_step13 = _iterator13.next()).done); _iteratorNormalCompletion13 = true) {
                    var field = _step13.value;
                    newFieldMap[field.name.value] = astBuilder.buildField(field);
                  }
                } catch (err) {
                  _didIteratorError13 = true;
                  _iteratorError13 = err;
                } finally {
                  try {
                    if (!_iteratorNormalCompletion13 && _iterator13.return != null) {
                      _iterator13.return();
                    }
                  } finally {
                    if (_didIteratorError13) {
                      throw _iteratorError13;
                    }
                  }
                }
              }
            } catch (err) {
              _didIteratorError12 = true;
              _iteratorError12 = err;
            } finally {
              try {
                if (!_iteratorNormalCompletion12 && _iterator12.return != null) {
                  _iterator12.return();
                }
              } finally {
                if (_didIteratorError12) {
                  throw _iteratorError12;
                }
              }
            }
          }
          return newFieldMap;
        }
        function extendType(typeDef) {
          if ((0, _definition.isListType)(typeDef)) {
            return (0, _definition.GraphQLList)(extendType(typeDef.ofType));
          }
          if ((0, _definition.isNonNullType)(typeDef)) {
            return (0, _definition.GraphQLNonNull)(extendType(typeDef.ofType));
          }
          return extendNamedType(typeDef);
        }
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/lexicographicSortSchema.js
  var require_lexicographicSortSchema = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/lexicographicSortSchema.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.lexicographicSortSchema = lexicographicSortSchema;
      var _objectValues = _interopRequireDefault(require_objectValues());
      var _keyValMap = _interopRequireDefault(require_keyValMap());
      var _schema = require_schema();
      var _directives = require_directives();
      var _definition = require_definition();
      var _scalars = require_scalars();
      var _introspection = require_introspection();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function _objectSpread(target) {
        for (var i = 1; i < arguments.length; i++) {
          var source = arguments[i] != null ? arguments[i] : {};
          var ownKeys = Object.keys(source);
          if (typeof Object.getOwnPropertySymbols === "function") {
            ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
              return Object.getOwnPropertyDescriptor(source, sym).enumerable;
            }));
          }
          ownKeys.forEach(function(key) {
            _defineProperty(target, key, source[key]);
          });
        }
        return target;
      }
      function _defineProperty(obj, key, value) {
        if (key in obj) {
          Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
        } else {
          obj[key] = value;
        }
        return obj;
      }
      function lexicographicSortSchema(schema2) {
        var cache = /* @__PURE__ */ Object.create(null);
        var sortMaybeType = function sortMaybeType2(maybeType) {
          return maybeType && sortNamedType(maybeType);
        };
        return new _schema.GraphQLSchema({
          types: sortTypes((0, _objectValues.default)(schema2.getTypeMap())),
          directives: sortByName(schema2.getDirectives()).map(sortDirective),
          query: sortMaybeType(schema2.getQueryType()),
          mutation: sortMaybeType(schema2.getMutationType()),
          subscription: sortMaybeType(schema2.getSubscriptionType()),
          astNode: schema2.astNode
        });
        function sortDirective(directive) {
          return new _directives.GraphQLDirective({
            name: directive.name,
            description: directive.description,
            locations: sortBy(directive.locations, function(x) {
              return x;
            }),
            args: sortArgs(directive.args),
            astNode: directive.astNode
          });
        }
        function sortArgs(args) {
          return (0, _keyValMap.default)(sortByName(args), function(arg) {
            return arg.name;
          }, function(arg) {
            return _objectSpread({}, arg, {
              type: sortType(arg.type)
            });
          });
        }
        function sortFields(fieldsMap) {
          return sortObjMap(fieldsMap, function(field) {
            return {
              type: sortType(field.type),
              args: sortArgs(field.args),
              resolve: field.resolve,
              subscribe: field.subscribe,
              deprecationReason: field.deprecationReason,
              description: field.description,
              astNode: field.astNode
            };
          });
        }
        function sortInputFields(fieldsMap) {
          return sortObjMap(fieldsMap, function(field) {
            return {
              type: sortType(field.type),
              defaultValue: field.defaultValue,
              description: field.description,
              astNode: field.astNode
            };
          });
        }
        function sortType(type) {
          if ((0, _definition.isListType)(type)) {
            return new _definition.GraphQLList(sortType(type.ofType));
          } else if ((0, _definition.isNonNullType)(type)) {
            return new _definition.GraphQLNonNull(sortType(type.ofType));
          }
          return sortNamedType(type);
        }
        function sortTypes(arr) {
          return sortByName(arr).map(sortNamedType);
        }
        function sortNamedType(type) {
          if ((0, _scalars.isSpecifiedScalarType)(type) || (0, _introspection.isIntrospectionType)(type)) {
            return type;
          }
          var sortedType = cache[type.name];
          if (!sortedType) {
            sortedType = sortNamedTypeImpl(type);
            cache[type.name] = sortedType;
          }
          return sortedType;
        }
        function sortNamedTypeImpl(type) {
          if ((0, _definition.isScalarType)(type)) {
            return type;
          } else if ((0, _definition.isObjectType)(type)) {
            return new _definition.GraphQLObjectType({
              name: type.name,
              interfaces: function interfaces() {
                return sortTypes(type.getInterfaces());
              },
              fields: function fields() {
                return sortFields(type.getFields());
              },
              isTypeOf: type.isTypeOf,
              description: type.description,
              astNode: type.astNode,
              extensionASTNodes: type.extensionASTNodes
            });
          } else if ((0, _definition.isInterfaceType)(type)) {
            return new _definition.GraphQLInterfaceType({
              name: type.name,
              fields: function fields() {
                return sortFields(type.getFields());
              },
              resolveType: type.resolveType,
              description: type.description,
              astNode: type.astNode,
              extensionASTNodes: type.extensionASTNodes
            });
          } else if ((0, _definition.isUnionType)(type)) {
            return new _definition.GraphQLUnionType({
              name: type.name,
              types: function types() {
                return sortTypes(type.getTypes());
              },
              resolveType: type.resolveType,
              description: type.description,
              astNode: type.astNode
            });
          } else if ((0, _definition.isEnumType)(type)) {
            return new _definition.GraphQLEnumType({
              name: type.name,
              values: (0, _keyValMap.default)(sortByName(type.getValues()), function(val) {
                return val.name;
              }, function(val) {
                return {
                  value: val.value,
                  deprecationReason: val.deprecationReason,
                  description: val.description,
                  astNode: val.astNode
                };
              }),
              description: type.description,
              astNode: type.astNode
            });
          } else if ((0, _definition.isInputObjectType)(type)) {
            return new _definition.GraphQLInputObjectType({
              name: type.name,
              fields: function fields() {
                return sortInputFields(type.getFields());
              },
              description: type.description,
              astNode: type.astNode
            });
          }
          throw new Error('Unknown type: "'.concat(type, '"'));
        }
      }
      function sortObjMap(map, sortValueFn) {
        var sortedMap = /* @__PURE__ */ Object.create(null);
        var sortedKeys = sortBy(Object.keys(map), function(x) {
          return x;
        });
        for (var _i = 0; _i < sortedKeys.length; _i++) {
          var key = sortedKeys[_i];
          var value = map[key];
          sortedMap[key] = sortValueFn ? sortValueFn(value) : value;
        }
        return sortedMap;
      }
      function sortByName(array) {
        return sortBy(array, function(obj) {
          return obj.name;
        });
      }
      function sortBy(array, mapToKey) {
        return array.slice().sort(function(obj1, obj2) {
          var key1 = mapToKey(obj1);
          var key2 = mapToKey(obj2);
          return key1.localeCompare(key2);
        });
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/schemaPrinter.js
  var require_schemaPrinter = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/schemaPrinter.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.printSchema = printSchema;
      exports.printIntrospectionSchema = printIntrospectionSchema;
      exports.printType = printType;
      var _objectValues = _interopRequireDefault(require_objectValues());
      var _isNullish = _interopRequireDefault(require_isNullish());
      var _isInvalid = _interopRequireDefault(require_isInvalid());
      var _astFromValue = require_astFromValue();
      var _printer = require_printer();
      var _definition = require_definition();
      var _scalars = require_scalars();
      var _directives = require_directives();
      var _introspection = require_introspection();
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      function printSchema(schema2, options) {
        return printFilteredSchema(schema2, function(n) {
          return !(0, _directives.isSpecifiedDirective)(n);
        }, isDefinedType, options);
      }
      function printIntrospectionSchema(schema2, options) {
        return printFilteredSchema(schema2, _directives.isSpecifiedDirective, _introspection.isIntrospectionType, options);
      }
      function isDefinedType(type) {
        return !(0, _scalars.isSpecifiedScalarType)(type) && !(0, _introspection.isIntrospectionType)(type);
      }
      function printFilteredSchema(schema2, directiveFilter, typeFilter, options) {
        var directives = schema2.getDirectives().filter(directiveFilter);
        var typeMap = schema2.getTypeMap();
        var types = (0, _objectValues.default)(typeMap).sort(function(type1, type2) {
          return type1.name.localeCompare(type2.name);
        }).filter(typeFilter);
        return [printSchemaDefinition(schema2)].concat(directives.map(function(directive) {
          return printDirective(directive, options);
        }), types.map(function(type) {
          return printType(type, options);
        })).filter(Boolean).join("\n\n") + "\n";
      }
      function printSchemaDefinition(schema2) {
        if (isSchemaOfCommonNames(schema2)) {
          return;
        }
        var operationTypes = [];
        var queryType = schema2.getQueryType();
        if (queryType) {
          operationTypes.push("  query: ".concat(queryType.name));
        }
        var mutationType = schema2.getMutationType();
        if (mutationType) {
          operationTypes.push("  mutation: ".concat(mutationType.name));
        }
        var subscriptionType = schema2.getSubscriptionType();
        if (subscriptionType) {
          operationTypes.push("  subscription: ".concat(subscriptionType.name));
        }
        return "schema {\n".concat(operationTypes.join("\n"), "\n}");
      }
      function isSchemaOfCommonNames(schema2) {
        var queryType = schema2.getQueryType();
        if (queryType && queryType.name !== "Query") {
          return false;
        }
        var mutationType = schema2.getMutationType();
        if (mutationType && mutationType.name !== "Mutation") {
          return false;
        }
        var subscriptionType = schema2.getSubscriptionType();
        if (subscriptionType && subscriptionType.name !== "Subscription") {
          return false;
        }
        return true;
      }
      function printType(type, options) {
        if ((0, _definition.isScalarType)(type)) {
          return printScalar(type, options);
        } else if ((0, _definition.isObjectType)(type)) {
          return printObject(type, options);
        } else if ((0, _definition.isInterfaceType)(type)) {
          return printInterface(type, options);
        } else if ((0, _definition.isUnionType)(type)) {
          return printUnion(type, options);
        } else if ((0, _definition.isEnumType)(type)) {
          return printEnum(type, options);
        } else if ((0, _definition.isInputObjectType)(type)) {
          return printInputObject(type, options);
        }
        throw new Error("Unknown type: ".concat(type, "."));
      }
      function printScalar(type, options) {
        return printDescription(options, type) + "scalar ".concat(type.name);
      }
      function printObject(type, options) {
        var interfaces = type.getInterfaces();
        var implementedInterfaces = interfaces.length ? " implements " + interfaces.map(function(i) {
          return i.name;
        }).join(" & ") : "";
        return printDescription(options, type) + "type ".concat(type.name).concat(implementedInterfaces, " {\n") + printFields(options, type) + "\n}";
      }
      function printInterface(type, options) {
        return printDescription(options, type) + "interface ".concat(type.name, " {\n") + printFields(options, type) + "\n}";
      }
      function printUnion(type, options) {
        return printDescription(options, type) + "union ".concat(type.name, " = ").concat(type.getTypes().join(" | "));
      }
      function printEnum(type, options) {
        return printDescription(options, type) + "enum ".concat(type.name, " {\n") + printEnumValues(type.getValues(), options) + "\n}";
      }
      function printEnumValues(values, options) {
        return values.map(function(value, i) {
          return printDescription(options, value, "  ", !i) + "  " + value.name + printDeprecated(value);
        }).join("\n");
      }
      function printInputObject(type, options) {
        var fields = (0, _objectValues.default)(type.getFields());
        return printDescription(options, type) + "input ".concat(type.name, " {\n") + fields.map(function(f, i) {
          return printDescription(options, f, "  ", !i) + "  " + printInputValue(f);
        }).join("\n") + "\n}";
      }
      function printFields(options, type) {
        var fields = (0, _objectValues.default)(type.getFields());
        return fields.map(function(f, i) {
          return printDescription(options, f, "  ", !i) + "  " + f.name + printArgs(options, f.args, "  ") + ": " + String(f.type) + printDeprecated(f);
        }).join("\n");
      }
      function printArgs(options, args) {
        var indentation = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "";
        if (args.length === 0) {
          return "";
        }
        if (args.every(function(arg) {
          return !arg.description;
        })) {
          return "(" + args.map(printInputValue).join(", ") + ")";
        }
        return "(\n" + args.map(function(arg, i) {
          return printDescription(options, arg, "  " + indentation, !i) + "  " + indentation + printInputValue(arg);
        }).join("\n") + "\n" + indentation + ")";
      }
      function printInputValue(arg) {
        var argDecl = arg.name + ": " + String(arg.type);
        if (!(0, _isInvalid.default)(arg.defaultValue)) {
          argDecl += " = ".concat((0, _printer.print)((0, _astFromValue.astFromValue)(arg.defaultValue, arg.type)));
        }
        return argDecl;
      }
      function printDirective(directive, options) {
        return printDescription(options, directive) + "directive @" + directive.name + printArgs(options, directive.args) + " on " + directive.locations.join(" | ");
      }
      function printDeprecated(fieldOrEnumVal) {
        if (!fieldOrEnumVal.isDeprecated) {
          return "";
        }
        var reason = fieldOrEnumVal.deprecationReason;
        if ((0, _isNullish.default)(reason) || reason === "" || reason === _directives.DEFAULT_DEPRECATION_REASON) {
          return " @deprecated";
        }
        return " @deprecated(reason: " + (0, _printer.print)((0, _astFromValue.astFromValue)(reason, _scalars.GraphQLString)) + ")";
      }
      function printDescription(options, def) {
        var indentation = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "";
        var firstInBlock = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : true;
        if (!def.description) {
          return "";
        }
        var lines = descriptionLines(def.description, 120 - indentation.length);
        if (options && options.commentDescriptions) {
          return printDescriptionWithComments(lines, indentation, firstInBlock);
        }
        var description = indentation && !firstInBlock ? "\n" + indentation + '"""' : indentation + '"""';
        if (lines.length === 1 && lines[0].length < 70 && lines[0][lines[0].length - 1] !== '"') {
          return description + escapeQuote(lines[0]) + '"""\n';
        }
        var hasLeadingSpace = lines[0][0] === " " || lines[0][0] === "	";
        if (!hasLeadingSpace) {
          description += "\n";
        }
        for (var i = 0; i < lines.length; i++) {
          if (i !== 0 || !hasLeadingSpace) {
            description += indentation;
          }
          description += escapeQuote(lines[i]) + "\n";
        }
        description += indentation + '"""\n';
        return description;
      }
      function escapeQuote(line) {
        return line.replace(/"""/g, '\\"""');
      }
      function printDescriptionWithComments(lines, indentation, firstInBlock) {
        var description = indentation && !firstInBlock ? "\n" : "";
        for (var i = 0; i < lines.length; i++) {
          if (lines[i] === "") {
            description += indentation + "#\n";
          } else {
            description += indentation + "# " + lines[i] + "\n";
          }
        }
        return description;
      }
      function descriptionLines(description, maxLen) {
        var lines = [];
        var rawLines = description.split("\n");
        for (var i = 0; i < rawLines.length; i++) {
          if (rawLines[i] === "") {
            lines.push(rawLines[i]);
          } else {
            var sublines = breakLine(rawLines[i], maxLen);
            for (var j = 0; j < sublines.length; j++) {
              lines.push(sublines[j]);
            }
          }
        }
        return lines;
      }
      function breakLine(line, maxLen) {
        if (line.length < maxLen + 5) {
          return [line];
        }
        var parts = line.split(new RegExp("((?: |^).{15,".concat(maxLen - 40, "}(?= |$))")));
        if (parts.length < 4) {
          return [line];
        }
        var sublines = [parts[0] + parts[1] + parts[2]];
        for (var i = 3; i < parts.length; i += 2) {
          sublines.push(parts[i].slice(1) + parts[i + 1]);
        }
        return sublines;
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/isValidJSValue.js
  var require_isValidJSValue = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/isValidJSValue.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.isValidJSValue = isValidJSValue;
      var _coerceValue = require_coerceValue();
      function isValidJSValue(value, type) {
        var errors = (0, _coerceValue.coerceValue)(value, type).errors;
        return errors ? errors.map(function(error) {
          return error.message;
        }) : [];
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/isValidLiteralValue.js
  var require_isValidLiteralValue = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/isValidLiteralValue.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.isValidLiteralValue = isValidLiteralValue;
      var _TypeInfo = require_TypeInfo();
      var _kinds = require_kinds();
      var _visitor = require_visitor();
      var _schema = require_schema();
      var _ValuesOfCorrectType = require_ValuesOfCorrectType();
      var _ValidationContext = require_ValidationContext();
      function isValidLiteralValue(type, valueNode) {
        var emptySchema = new _schema.GraphQLSchema({});
        var emptyDoc = {
          kind: _kinds.Kind.DOCUMENT,
          definitions: []
        };
        var typeInfo = new _TypeInfo.TypeInfo(emptySchema, void 0, type);
        var context = new _ValidationContext.ValidationContext(emptySchema, emptyDoc, typeInfo);
        var visitor = (0, _ValuesOfCorrectType.ValuesOfCorrectType)(context);
        (0, _visitor.visit)(valueNode, (0, _visitor.visitWithTypeInfo)(typeInfo, visitor));
        return context.getErrors();
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/concatAST.js
  var require_concatAST = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/concatAST.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.concatAST = concatAST;
      function concatAST(asts) {
        var batchDefinitions = [];
        for (var i = 0; i < asts.length; i++) {
          var definitions = asts[i].definitions;
          for (var j = 0; j < definitions.length; j++) {
            batchDefinitions.push(definitions[j]);
          }
        }
        return {
          kind: "Document",
          definitions: batchDefinitions
        };
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/separateOperations.js
  var require_separateOperations = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/separateOperations.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.separateOperations = separateOperations;
      var _visitor = require_visitor();
      function separateOperations(documentAST) {
        var operations = [];
        var fragments = /* @__PURE__ */ Object.create(null);
        var positions = /* @__PURE__ */ new Map();
        var depGraph = /* @__PURE__ */ Object.create(null);
        var fromName;
        var idx = 0;
        (0, _visitor.visit)(documentAST, {
          OperationDefinition: function OperationDefinition(node) {
            fromName = opName(node);
            operations.push(node);
            positions.set(node, idx++);
          },
          FragmentDefinition: function FragmentDefinition(node) {
            fromName = node.name.value;
            fragments[fromName] = node;
            positions.set(node, idx++);
          },
          FragmentSpread: function FragmentSpread(node) {
            var toName = node.name.value;
            (depGraph[fromName] || (depGraph[fromName] = /* @__PURE__ */ Object.create(null)))[toName] = true;
          }
        });
        var separatedDocumentASTs = /* @__PURE__ */ Object.create(null);
        for (var _i = 0; _i < operations.length; _i++) {
          var operation = operations[_i];
          var operationName = opName(operation);
          var dependencies = /* @__PURE__ */ Object.create(null);
          collectTransitiveDependencies(dependencies, depGraph, operationName);
          var definitions = [operation];
          var _arr = Object.keys(dependencies);
          for (var _i2 = 0; _i2 < _arr.length; _i2++) {
            var name = _arr[_i2];
            definitions.push(fragments[name]);
          }
          definitions.sort(function(n1, n2) {
            return (positions.get(n1) || 0) - (positions.get(n2) || 0);
          });
          separatedDocumentASTs[operationName] = {
            kind: "Document",
            definitions
          };
        }
        return separatedDocumentASTs;
      }
      function opName(operation) {
        return operation.name ? operation.name.value : "";
      }
      function collectTransitiveDependencies(collected, depGraph, fromName) {
        var immediateDeps = depGraph[fromName];
        if (immediateDeps) {
          var _arr2 = Object.keys(immediateDeps);
          for (var _i3 = 0; _i3 < _arr2.length; _i3++) {
            var toName = _arr2[_i3];
            if (!collected[toName]) {
              collected[toName] = true;
              collectTransitiveDependencies(collected, depGraph, toName);
            }
          }
        }
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/findBreakingChanges.js
  var require_findBreakingChanges = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/findBreakingChanges.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.findBreakingChanges = findBreakingChanges;
      exports.findDangerousChanges = findDangerousChanges;
      exports.findRemovedTypes = findRemovedTypes;
      exports.findTypesThatChangedKind = findTypesThatChangedKind;
      exports.findArgChanges = findArgChanges;
      exports.findFieldsThatChangedTypeOnObjectOrInterfaceTypes = findFieldsThatChangedTypeOnObjectOrInterfaceTypes;
      exports.findFieldsThatChangedTypeOnInputObjectTypes = findFieldsThatChangedTypeOnInputObjectTypes;
      exports.findTypesRemovedFromUnions = findTypesRemovedFromUnions;
      exports.findTypesAddedToUnions = findTypesAddedToUnions;
      exports.findValuesRemovedFromEnums = findValuesRemovedFromEnums;
      exports.findValuesAddedToEnums = findValuesAddedToEnums;
      exports.findInterfacesRemovedFromObjectTypes = findInterfacesRemovedFromObjectTypes;
      exports.findInterfacesAddedToObjectTypes = findInterfacesAddedToObjectTypes;
      exports.findRemovedDirectives = findRemovedDirectives;
      exports.findRemovedDirectiveArgs = findRemovedDirectiveArgs;
      exports.findAddedNonNullDirectiveArgs = findAddedNonNullDirectiveArgs;
      exports.findRemovedLocationsForDirective = findRemovedLocationsForDirective;
      exports.findRemovedDirectiveLocations = findRemovedDirectiveLocations;
      exports.DangerousChangeType = exports.BreakingChangeType = void 0;
      var _find = _interopRequireDefault(require_find());
      var _definition = require_definition();
      var _keyMap = _interopRequireDefault(require_keyMap());
      function _interopRequireDefault(obj) {
        return obj && obj.__esModule ? obj : { default: obj };
      }
      var BreakingChangeType = {
        FIELD_CHANGED_KIND: "FIELD_CHANGED_KIND",
        FIELD_REMOVED: "FIELD_REMOVED",
        TYPE_CHANGED_KIND: "TYPE_CHANGED_KIND",
        TYPE_REMOVED: "TYPE_REMOVED",
        TYPE_REMOVED_FROM_UNION: "TYPE_REMOVED_FROM_UNION",
        VALUE_REMOVED_FROM_ENUM: "VALUE_REMOVED_FROM_ENUM",
        ARG_REMOVED: "ARG_REMOVED",
        ARG_CHANGED_KIND: "ARG_CHANGED_KIND",
        REQUIRED_ARG_ADDED: "REQUIRED_ARG_ADDED",
        REQUIRED_INPUT_FIELD_ADDED: "REQUIRED_INPUT_FIELD_ADDED",
        INTERFACE_REMOVED_FROM_OBJECT: "INTERFACE_REMOVED_FROM_OBJECT",
        DIRECTIVE_REMOVED: "DIRECTIVE_REMOVED",
        DIRECTIVE_ARG_REMOVED: "DIRECTIVE_ARG_REMOVED",
        DIRECTIVE_LOCATION_REMOVED: "DIRECTIVE_LOCATION_REMOVED",
        REQUIRED_DIRECTIVE_ARG_ADDED: "REQUIRED_DIRECTIVE_ARG_ADDED"
      };
      exports.BreakingChangeType = BreakingChangeType;
      var DangerousChangeType = {
        ARG_DEFAULT_VALUE_CHANGE: "ARG_DEFAULT_VALUE_CHANGE",
        VALUE_ADDED_TO_ENUM: "VALUE_ADDED_TO_ENUM",
        INTERFACE_ADDED_TO_OBJECT: "INTERFACE_ADDED_TO_OBJECT",
        TYPE_ADDED_TO_UNION: "TYPE_ADDED_TO_UNION",
        OPTIONAL_INPUT_FIELD_ADDED: "OPTIONAL_INPUT_FIELD_ADDED",
        OPTIONAL_ARG_ADDED: "OPTIONAL_ARG_ADDED"
      };
      exports.DangerousChangeType = DangerousChangeType;
      function findBreakingChanges(oldSchema, newSchema) {
        return [].concat(findRemovedTypes(oldSchema, newSchema), findTypesThatChangedKind(oldSchema, newSchema), findFieldsThatChangedTypeOnObjectOrInterfaceTypes(oldSchema, newSchema), findFieldsThatChangedTypeOnInputObjectTypes(oldSchema, newSchema).breakingChanges, findTypesRemovedFromUnions(oldSchema, newSchema), findValuesRemovedFromEnums(oldSchema, newSchema), findArgChanges(oldSchema, newSchema).breakingChanges, findInterfacesRemovedFromObjectTypes(oldSchema, newSchema), findRemovedDirectives(oldSchema, newSchema), findRemovedDirectiveArgs(oldSchema, newSchema), findAddedNonNullDirectiveArgs(oldSchema, newSchema), findRemovedDirectiveLocations(oldSchema, newSchema));
      }
      function findDangerousChanges(oldSchema, newSchema) {
        return [].concat(findArgChanges(oldSchema, newSchema).dangerousChanges, findValuesAddedToEnums(oldSchema, newSchema), findInterfacesAddedToObjectTypes(oldSchema, newSchema), findTypesAddedToUnions(oldSchema, newSchema), findFieldsThatChangedTypeOnInputObjectTypes(oldSchema, newSchema).dangerousChanges);
      }
      function findRemovedTypes(oldSchema, newSchema) {
        var oldTypeMap = oldSchema.getTypeMap();
        var newTypeMap = newSchema.getTypeMap();
        var breakingChanges = [];
        var _arr = Object.keys(oldTypeMap);
        for (var _i = 0; _i < _arr.length; _i++) {
          var typeName = _arr[_i];
          if (!newTypeMap[typeName]) {
            breakingChanges.push({
              type: BreakingChangeType.TYPE_REMOVED,
              description: "".concat(typeName, " was removed.")
            });
          }
        }
        return breakingChanges;
      }
      function findTypesThatChangedKind(oldSchema, newSchema) {
        var oldTypeMap = oldSchema.getTypeMap();
        var newTypeMap = newSchema.getTypeMap();
        var breakingChanges = [];
        var _arr2 = Object.keys(oldTypeMap);
        for (var _i2 = 0; _i2 < _arr2.length; _i2++) {
          var typeName = _arr2[_i2];
          if (!newTypeMap[typeName]) {
            continue;
          }
          var oldType = oldTypeMap[typeName];
          var newType = newTypeMap[typeName];
          if (oldType.constructor !== newType.constructor) {
            breakingChanges.push({
              type: BreakingChangeType.TYPE_CHANGED_KIND,
              description: "".concat(typeName, " changed from ") + "".concat(typeKindName(oldType), " to ").concat(typeKindName(newType), ".")
            });
          }
        }
        return breakingChanges;
      }
      function findArgChanges(oldSchema, newSchema) {
        var oldTypeMap = oldSchema.getTypeMap();
        var newTypeMap = newSchema.getTypeMap();
        var breakingChanges = [];
        var dangerousChanges = [];
        var _arr3 = Object.keys(oldTypeMap);
        for (var _i3 = 0; _i3 < _arr3.length; _i3++) {
          var typeName = _arr3[_i3];
          var oldType = oldTypeMap[typeName];
          var newType = newTypeMap[typeName];
          if (!((0, _definition.isObjectType)(oldType) || (0, _definition.isInterfaceType)(oldType)) || !((0, _definition.isObjectType)(newType) || (0, _definition.isInterfaceType)(newType)) || newType.constructor !== oldType.constructor) {
            continue;
          }
          var oldTypeFields = oldType.getFields();
          var newTypeFields = newType.getFields();
          var _arr4 = Object.keys(oldTypeFields);
          for (var _i4 = 0; _i4 < _arr4.length; _i4++) {
            var fieldName = _arr4[_i4];
            if (!newTypeFields[fieldName]) {
              continue;
            }
            var _iteratorNormalCompletion = true;
            var _didIteratorError = false;
            var _iteratorError = void 0;
            try {
              var _loop = function _loop3() {
                var oldArgDef = _step.value;
                var newArgs = newTypeFields[fieldName].args;
                var newArgDef = (0, _find.default)(newArgs, function(arg) {
                  return arg.name === oldArgDef.name;
                });
                if (!newArgDef) {
                  breakingChanges.push({
                    type: BreakingChangeType.ARG_REMOVED,
                    description: "".concat(oldType.name, ".").concat(fieldName, " arg ") + "".concat(oldArgDef.name, " was removed")
                  });
                } else {
                  var isSafe = isChangeSafeForInputObjectFieldOrFieldArg(oldArgDef.type, newArgDef.type);
                  if (!isSafe) {
                    breakingChanges.push({
                      type: BreakingChangeType.ARG_CHANGED_KIND,
                      description: "".concat(oldType.name, ".").concat(fieldName, " arg ") + "".concat(oldArgDef.name, " has changed type from ") + "".concat(oldArgDef.type.toString(), " to ").concat(newArgDef.type.toString())
                    });
                  } else if (oldArgDef.defaultValue !== void 0 && oldArgDef.defaultValue !== newArgDef.defaultValue) {
                    dangerousChanges.push({
                      type: DangerousChangeType.ARG_DEFAULT_VALUE_CHANGE,
                      description: "".concat(oldType.name, ".").concat(fieldName, " arg ") + "".concat(oldArgDef.name, " has changed defaultValue")
                    });
                  }
                }
              };
              for (var _iterator = oldTypeFields[fieldName].args[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
                _loop();
              }
            } catch (err) {
              _didIteratorError = true;
              _iteratorError = err;
            } finally {
              try {
                if (!_iteratorNormalCompletion && _iterator.return != null) {
                  _iterator.return();
                }
              } finally {
                if (_didIteratorError) {
                  throw _iteratorError;
                }
              }
            }
            var _iteratorNormalCompletion2 = true;
            var _didIteratorError2 = false;
            var _iteratorError2 = void 0;
            try {
              var _loop2 = function _loop22() {
                var newArgDef = _step2.value;
                var oldArgs = oldTypeFields[fieldName].args;
                var oldArgDef = (0, _find.default)(oldArgs, function(arg) {
                  return arg.name === newArgDef.name;
                });
                if (!oldArgDef) {
                  var argName = newArgDef.name;
                  if ((0, _definition.isRequiredArgument)(newArgDef)) {
                    breakingChanges.push({
                      type: BreakingChangeType.REQUIRED_ARG_ADDED,
                      description: "A required arg ".concat(argName, " on ") + "".concat(typeName, ".").concat(fieldName, " was added")
                    });
                  } else {
                    dangerousChanges.push({
                      type: DangerousChangeType.OPTIONAL_ARG_ADDED,
                      description: "An optional arg ".concat(argName, " on ") + "".concat(typeName, ".").concat(fieldName, " was added")
                    });
                  }
                }
              };
              for (var _iterator2 = newTypeFields[fieldName].args[Symbol.iterator](), _step2; !(_iteratorNormalCompletion2 = (_step2 = _iterator2.next()).done); _iteratorNormalCompletion2 = true) {
                _loop2();
              }
            } catch (err) {
              _didIteratorError2 = true;
              _iteratorError2 = err;
            } finally {
              try {
                if (!_iteratorNormalCompletion2 && _iterator2.return != null) {
                  _iterator2.return();
                }
              } finally {
                if (_didIteratorError2) {
                  throw _iteratorError2;
                }
              }
            }
          }
        }
        return {
          breakingChanges,
          dangerousChanges
        };
      }
      function typeKindName(type) {
        if ((0, _definition.isScalarType)(type)) {
          return "a Scalar type";
        }
        if ((0, _definition.isObjectType)(type)) {
          return "an Object type";
        }
        if ((0, _definition.isInterfaceType)(type)) {
          return "an Interface type";
        }
        if ((0, _definition.isUnionType)(type)) {
          return "a Union type";
        }
        if ((0, _definition.isEnumType)(type)) {
          return "an Enum type";
        }
        if ((0, _definition.isInputObjectType)(type)) {
          return "an Input type";
        }
        throw new TypeError("Unknown type " + type.constructor.name);
      }
      function findFieldsThatChangedTypeOnObjectOrInterfaceTypes(oldSchema, newSchema) {
        var oldTypeMap = oldSchema.getTypeMap();
        var newTypeMap = newSchema.getTypeMap();
        var breakingChanges = [];
        var _arr5 = Object.keys(oldTypeMap);
        for (var _i5 = 0; _i5 < _arr5.length; _i5++) {
          var typeName = _arr5[_i5];
          var oldType = oldTypeMap[typeName];
          var newType = newTypeMap[typeName];
          if (!((0, _definition.isObjectType)(oldType) || (0, _definition.isInterfaceType)(oldType)) || !((0, _definition.isObjectType)(newType) || (0, _definition.isInterfaceType)(newType)) || newType.constructor !== oldType.constructor) {
            continue;
          }
          var oldTypeFieldsDef = oldType.getFields();
          var newTypeFieldsDef = newType.getFields();
          var _arr6 = Object.keys(oldTypeFieldsDef);
          for (var _i6 = 0; _i6 < _arr6.length; _i6++) {
            var fieldName = _arr6[_i6];
            if (!(fieldName in newTypeFieldsDef)) {
              breakingChanges.push({
                type: BreakingChangeType.FIELD_REMOVED,
                description: "".concat(typeName, ".").concat(fieldName, " was removed.")
              });
            } else {
              var oldFieldType = oldTypeFieldsDef[fieldName].type;
              var newFieldType = newTypeFieldsDef[fieldName].type;
              var isSafe = isChangeSafeForObjectOrInterfaceField(oldFieldType, newFieldType);
              if (!isSafe) {
                var oldFieldTypeString = (0, _definition.isNamedType)(oldFieldType) ? oldFieldType.name : oldFieldType.toString();
                var newFieldTypeString = (0, _definition.isNamedType)(newFieldType) ? newFieldType.name : newFieldType.toString();
                breakingChanges.push({
                  type: BreakingChangeType.FIELD_CHANGED_KIND,
                  description: "".concat(typeName, ".").concat(fieldName, " changed type from ") + "".concat(oldFieldTypeString, " to ").concat(newFieldTypeString, ".")
                });
              }
            }
          }
        }
        return breakingChanges;
      }
      function findFieldsThatChangedTypeOnInputObjectTypes(oldSchema, newSchema) {
        var oldTypeMap = oldSchema.getTypeMap();
        var newTypeMap = newSchema.getTypeMap();
        var breakingChanges = [];
        var dangerousChanges = [];
        var _arr7 = Object.keys(oldTypeMap);
        for (var _i7 = 0; _i7 < _arr7.length; _i7++) {
          var typeName = _arr7[_i7];
          var oldType = oldTypeMap[typeName];
          var newType = newTypeMap[typeName];
          if (!(0, _definition.isInputObjectType)(oldType) || !(0, _definition.isInputObjectType)(newType)) {
            continue;
          }
          var oldTypeFieldsDef = oldType.getFields();
          var newTypeFieldsDef = newType.getFields();
          var _arr8 = Object.keys(oldTypeFieldsDef);
          for (var _i8 = 0; _i8 < _arr8.length; _i8++) {
            var fieldName = _arr8[_i8];
            if (!(fieldName in newTypeFieldsDef)) {
              breakingChanges.push({
                type: BreakingChangeType.FIELD_REMOVED,
                description: "".concat(typeName, ".").concat(fieldName, " was removed.")
              });
            } else {
              var oldFieldType = oldTypeFieldsDef[fieldName].type;
              var newFieldType = newTypeFieldsDef[fieldName].type;
              var isSafe = isChangeSafeForInputObjectFieldOrFieldArg(oldFieldType, newFieldType);
              if (!isSafe) {
                var oldFieldTypeString = (0, _definition.isNamedType)(oldFieldType) ? oldFieldType.name : oldFieldType.toString();
                var newFieldTypeString = (0, _definition.isNamedType)(newFieldType) ? newFieldType.name : newFieldType.toString();
                breakingChanges.push({
                  type: BreakingChangeType.FIELD_CHANGED_KIND,
                  description: "".concat(typeName, ".").concat(fieldName, " changed type from ") + "".concat(oldFieldTypeString, " to ").concat(newFieldTypeString, ".")
                });
              }
            }
          }
          var _arr9 = Object.keys(newTypeFieldsDef);
          for (var _i9 = 0; _i9 < _arr9.length; _i9++) {
            var _fieldName = _arr9[_i9];
            if (!(_fieldName in oldTypeFieldsDef)) {
              if ((0, _definition.isRequiredInputField)(newTypeFieldsDef[_fieldName])) {
                breakingChanges.push({
                  type: BreakingChangeType.REQUIRED_INPUT_FIELD_ADDED,
                  description: "A required field ".concat(_fieldName, " on ") + "input type ".concat(typeName, " was added.")
                });
              } else {
                dangerousChanges.push({
                  type: DangerousChangeType.OPTIONAL_INPUT_FIELD_ADDED,
                  description: "An optional field ".concat(_fieldName, " on ") + "input type ".concat(typeName, " was added.")
                });
              }
            }
          }
        }
        return {
          breakingChanges,
          dangerousChanges
        };
      }
      function isChangeSafeForObjectOrInterfaceField(oldType, newType) {
        if ((0, _definition.isNamedType)(oldType)) {
          return (
            // if they're both named types, see if their names are equivalent
            (0, _definition.isNamedType)(newType) && oldType.name === newType.name || // moving from nullable to non-null of the same underlying type is safe
            (0, _definition.isNonNullType)(newType) && isChangeSafeForObjectOrInterfaceField(oldType, newType.ofType)
          );
        } else if ((0, _definition.isListType)(oldType)) {
          return (
            // if they're both lists, make sure the underlying types are compatible
            (0, _definition.isListType)(newType) && isChangeSafeForObjectOrInterfaceField(oldType.ofType, newType.ofType) || // moving from nullable to non-null of the same underlying type is safe
            (0, _definition.isNonNullType)(newType) && isChangeSafeForObjectOrInterfaceField(oldType, newType.ofType)
          );
        } else if ((0, _definition.isNonNullType)(oldType)) {
          return (0, _definition.isNonNullType)(newType) && isChangeSafeForObjectOrInterfaceField(oldType.ofType, newType.ofType);
        }
        return false;
      }
      function isChangeSafeForInputObjectFieldOrFieldArg(oldType, newType) {
        if ((0, _definition.isNamedType)(oldType)) {
          return (0, _definition.isNamedType)(newType) && oldType.name === newType.name;
        } else if ((0, _definition.isListType)(oldType)) {
          return (0, _definition.isListType)(newType) && isChangeSafeForInputObjectFieldOrFieldArg(oldType.ofType, newType.ofType);
        } else if ((0, _definition.isNonNullType)(oldType)) {
          return (
            // if they're both non-null, make sure the underlying types are
            // compatible
            (0, _definition.isNonNullType)(newType) && isChangeSafeForInputObjectFieldOrFieldArg(oldType.ofType, newType.ofType) || // moving from non-null to nullable of the same underlying type is safe
            !(0, _definition.isNonNullType)(newType) && isChangeSafeForInputObjectFieldOrFieldArg(oldType.ofType, newType)
          );
        }
        return false;
      }
      function findTypesRemovedFromUnions(oldSchema, newSchema) {
        var oldTypeMap = oldSchema.getTypeMap();
        var newTypeMap = newSchema.getTypeMap();
        var typesRemovedFromUnion = [];
        var _arr10 = Object.keys(oldTypeMap);
        for (var _i10 = 0; _i10 < _arr10.length; _i10++) {
          var typeName = _arr10[_i10];
          var oldType = oldTypeMap[typeName];
          var newType = newTypeMap[typeName];
          if (!(0, _definition.isUnionType)(oldType) || !(0, _definition.isUnionType)(newType)) {
            continue;
          }
          var typeNamesInNewUnion = /* @__PURE__ */ Object.create(null);
          var _iteratorNormalCompletion3 = true;
          var _didIteratorError3 = false;
          var _iteratorError3 = void 0;
          try {
            for (var _iterator3 = newType.getTypes()[Symbol.iterator](), _step3; !(_iteratorNormalCompletion3 = (_step3 = _iterator3.next()).done); _iteratorNormalCompletion3 = true) {
              var type = _step3.value;
              typeNamesInNewUnion[type.name] = true;
            }
          } catch (err) {
            _didIteratorError3 = true;
            _iteratorError3 = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion3 && _iterator3.return != null) {
                _iterator3.return();
              }
            } finally {
              if (_didIteratorError3) {
                throw _iteratorError3;
              }
            }
          }
          var _iteratorNormalCompletion4 = true;
          var _didIteratorError4 = false;
          var _iteratorError4 = void 0;
          try {
            for (var _iterator4 = oldType.getTypes()[Symbol.iterator](), _step4; !(_iteratorNormalCompletion4 = (_step4 = _iterator4.next()).done); _iteratorNormalCompletion4 = true) {
              var _type = _step4.value;
              if (!typeNamesInNewUnion[_type.name]) {
                typesRemovedFromUnion.push({
                  type: BreakingChangeType.TYPE_REMOVED_FROM_UNION,
                  description: "".concat(_type.name, " was removed from union type ").concat(typeName, ".")
                });
              }
            }
          } catch (err) {
            _didIteratorError4 = true;
            _iteratorError4 = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion4 && _iterator4.return != null) {
                _iterator4.return();
              }
            } finally {
              if (_didIteratorError4) {
                throw _iteratorError4;
              }
            }
          }
        }
        return typesRemovedFromUnion;
      }
      function findTypesAddedToUnions(oldSchema, newSchema) {
        var oldTypeMap = oldSchema.getTypeMap();
        var newTypeMap = newSchema.getTypeMap();
        var typesAddedToUnion = [];
        var _arr11 = Object.keys(newTypeMap);
        for (var _i11 = 0; _i11 < _arr11.length; _i11++) {
          var typeName = _arr11[_i11];
          var oldType = oldTypeMap[typeName];
          var newType = newTypeMap[typeName];
          if (!(0, _definition.isUnionType)(oldType) || !(0, _definition.isUnionType)(newType)) {
            continue;
          }
          var typeNamesInOldUnion = /* @__PURE__ */ Object.create(null);
          var _iteratorNormalCompletion5 = true;
          var _didIteratorError5 = false;
          var _iteratorError5 = void 0;
          try {
            for (var _iterator5 = oldType.getTypes()[Symbol.iterator](), _step5; !(_iteratorNormalCompletion5 = (_step5 = _iterator5.next()).done); _iteratorNormalCompletion5 = true) {
              var type = _step5.value;
              typeNamesInOldUnion[type.name] = true;
            }
          } catch (err) {
            _didIteratorError5 = true;
            _iteratorError5 = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion5 && _iterator5.return != null) {
                _iterator5.return();
              }
            } finally {
              if (_didIteratorError5) {
                throw _iteratorError5;
              }
            }
          }
          var _iteratorNormalCompletion6 = true;
          var _didIteratorError6 = false;
          var _iteratorError6 = void 0;
          try {
            for (var _iterator6 = newType.getTypes()[Symbol.iterator](), _step6; !(_iteratorNormalCompletion6 = (_step6 = _iterator6.next()).done); _iteratorNormalCompletion6 = true) {
              var _type2 = _step6.value;
              if (!typeNamesInOldUnion[_type2.name]) {
                typesAddedToUnion.push({
                  type: DangerousChangeType.TYPE_ADDED_TO_UNION,
                  description: "".concat(_type2.name, " was added to union type ").concat(typeName, ".")
                });
              }
            }
          } catch (err) {
            _didIteratorError6 = true;
            _iteratorError6 = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion6 && _iterator6.return != null) {
                _iterator6.return();
              }
            } finally {
              if (_didIteratorError6) {
                throw _iteratorError6;
              }
            }
          }
        }
        return typesAddedToUnion;
      }
      function findValuesRemovedFromEnums(oldSchema, newSchema) {
        var oldTypeMap = oldSchema.getTypeMap();
        var newTypeMap = newSchema.getTypeMap();
        var valuesRemovedFromEnums = [];
        var _arr12 = Object.keys(oldTypeMap);
        for (var _i12 = 0; _i12 < _arr12.length; _i12++) {
          var typeName = _arr12[_i12];
          var oldType = oldTypeMap[typeName];
          var newType = newTypeMap[typeName];
          if (!(0, _definition.isEnumType)(oldType) || !(0, _definition.isEnumType)(newType)) {
            continue;
          }
          var valuesInNewEnum = /* @__PURE__ */ Object.create(null);
          var _iteratorNormalCompletion7 = true;
          var _didIteratorError7 = false;
          var _iteratorError7 = void 0;
          try {
            for (var _iterator7 = newType.getValues()[Symbol.iterator](), _step7; !(_iteratorNormalCompletion7 = (_step7 = _iterator7.next()).done); _iteratorNormalCompletion7 = true) {
              var value = _step7.value;
              valuesInNewEnum[value.name] = true;
            }
          } catch (err) {
            _didIteratorError7 = true;
            _iteratorError7 = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion7 && _iterator7.return != null) {
                _iterator7.return();
              }
            } finally {
              if (_didIteratorError7) {
                throw _iteratorError7;
              }
            }
          }
          var _iteratorNormalCompletion8 = true;
          var _didIteratorError8 = false;
          var _iteratorError8 = void 0;
          try {
            for (var _iterator8 = oldType.getValues()[Symbol.iterator](), _step8; !(_iteratorNormalCompletion8 = (_step8 = _iterator8.next()).done); _iteratorNormalCompletion8 = true) {
              var _value = _step8.value;
              if (!valuesInNewEnum[_value.name]) {
                valuesRemovedFromEnums.push({
                  type: BreakingChangeType.VALUE_REMOVED_FROM_ENUM,
                  description: "".concat(_value.name, " was removed from enum type ").concat(typeName, ".")
                });
              }
            }
          } catch (err) {
            _didIteratorError8 = true;
            _iteratorError8 = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion8 && _iterator8.return != null) {
                _iterator8.return();
              }
            } finally {
              if (_didIteratorError8) {
                throw _iteratorError8;
              }
            }
          }
        }
        return valuesRemovedFromEnums;
      }
      function findValuesAddedToEnums(oldSchema, newSchema) {
        var oldTypeMap = oldSchema.getTypeMap();
        var newTypeMap = newSchema.getTypeMap();
        var valuesAddedToEnums = [];
        var _arr13 = Object.keys(oldTypeMap);
        for (var _i13 = 0; _i13 < _arr13.length; _i13++) {
          var typeName = _arr13[_i13];
          var oldType = oldTypeMap[typeName];
          var newType = newTypeMap[typeName];
          if (!(0, _definition.isEnumType)(oldType) || !(0, _definition.isEnumType)(newType)) {
            continue;
          }
          var valuesInOldEnum = /* @__PURE__ */ Object.create(null);
          var _iteratorNormalCompletion9 = true;
          var _didIteratorError9 = false;
          var _iteratorError9 = void 0;
          try {
            for (var _iterator9 = oldType.getValues()[Symbol.iterator](), _step9; !(_iteratorNormalCompletion9 = (_step9 = _iterator9.next()).done); _iteratorNormalCompletion9 = true) {
              var value = _step9.value;
              valuesInOldEnum[value.name] = true;
            }
          } catch (err) {
            _didIteratorError9 = true;
            _iteratorError9 = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion9 && _iterator9.return != null) {
                _iterator9.return();
              }
            } finally {
              if (_didIteratorError9) {
                throw _iteratorError9;
              }
            }
          }
          var _iteratorNormalCompletion10 = true;
          var _didIteratorError10 = false;
          var _iteratorError10 = void 0;
          try {
            for (var _iterator10 = newType.getValues()[Symbol.iterator](), _step10; !(_iteratorNormalCompletion10 = (_step10 = _iterator10.next()).done); _iteratorNormalCompletion10 = true) {
              var _value2 = _step10.value;
              if (!valuesInOldEnum[_value2.name]) {
                valuesAddedToEnums.push({
                  type: DangerousChangeType.VALUE_ADDED_TO_ENUM,
                  description: "".concat(_value2.name, " was added to enum type ").concat(typeName, ".")
                });
              }
            }
          } catch (err) {
            _didIteratorError10 = true;
            _iteratorError10 = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion10 && _iterator10.return != null) {
                _iterator10.return();
              }
            } finally {
              if (_didIteratorError10) {
                throw _iteratorError10;
              }
            }
          }
        }
        return valuesAddedToEnums;
      }
      function findInterfacesRemovedFromObjectTypes(oldSchema, newSchema) {
        var oldTypeMap = oldSchema.getTypeMap();
        var newTypeMap = newSchema.getTypeMap();
        var breakingChanges = [];
        var _arr14 = Object.keys(oldTypeMap);
        for (var _i14 = 0; _i14 < _arr14.length; _i14++) {
          var typeName = _arr14[_i14];
          var oldType = oldTypeMap[typeName];
          var newType = newTypeMap[typeName];
          if (!(0, _definition.isObjectType)(oldType) || !(0, _definition.isObjectType)(newType)) {
            continue;
          }
          var oldInterfaces = oldType.getInterfaces();
          var newInterfaces = newType.getInterfaces();
          var _iteratorNormalCompletion11 = true;
          var _didIteratorError11 = false;
          var _iteratorError11 = void 0;
          try {
            var _loop3 = function _loop32() {
              var oldInterface = _step11.value;
              if (!newInterfaces.some(function(int) {
                return int.name === oldInterface.name;
              })) {
                breakingChanges.push({
                  type: BreakingChangeType.INTERFACE_REMOVED_FROM_OBJECT,
                  description: "".concat(typeName, " no longer implements interface ") + "".concat(oldInterface.name, ".")
                });
              }
            };
            for (var _iterator11 = oldInterfaces[Symbol.iterator](), _step11; !(_iteratorNormalCompletion11 = (_step11 = _iterator11.next()).done); _iteratorNormalCompletion11 = true) {
              _loop3();
            }
          } catch (err) {
            _didIteratorError11 = true;
            _iteratorError11 = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion11 && _iterator11.return != null) {
                _iterator11.return();
              }
            } finally {
              if (_didIteratorError11) {
                throw _iteratorError11;
              }
            }
          }
        }
        return breakingChanges;
      }
      function findInterfacesAddedToObjectTypes(oldSchema, newSchema) {
        var oldTypeMap = oldSchema.getTypeMap();
        var newTypeMap = newSchema.getTypeMap();
        var interfacesAddedToObjectTypes = [];
        var _arr15 = Object.keys(newTypeMap);
        for (var _i15 = 0; _i15 < _arr15.length; _i15++) {
          var typeName = _arr15[_i15];
          var oldType = oldTypeMap[typeName];
          var newType = newTypeMap[typeName];
          if (!(0, _definition.isObjectType)(oldType) || !(0, _definition.isObjectType)(newType)) {
            continue;
          }
          var oldInterfaces = oldType.getInterfaces();
          var newInterfaces = newType.getInterfaces();
          var _iteratorNormalCompletion12 = true;
          var _didIteratorError12 = false;
          var _iteratorError12 = void 0;
          try {
            var _loop4 = function _loop42() {
              var newInterface = _step12.value;
              if (!oldInterfaces.some(function(int) {
                return int.name === newInterface.name;
              })) {
                interfacesAddedToObjectTypes.push({
                  type: DangerousChangeType.INTERFACE_ADDED_TO_OBJECT,
                  description: "".concat(newInterface.name, " added to interfaces implemented ") + "by ".concat(typeName, ".")
                });
              }
            };
            for (var _iterator12 = newInterfaces[Symbol.iterator](), _step12; !(_iteratorNormalCompletion12 = (_step12 = _iterator12.next()).done); _iteratorNormalCompletion12 = true) {
              _loop4();
            }
          } catch (err) {
            _didIteratorError12 = true;
            _iteratorError12 = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion12 && _iterator12.return != null) {
                _iterator12.return();
              }
            } finally {
              if (_didIteratorError12) {
                throw _iteratorError12;
              }
            }
          }
        }
        return interfacesAddedToObjectTypes;
      }
      function findRemovedDirectives(oldSchema, newSchema) {
        var removedDirectives = [];
        var newSchemaDirectiveMap = getDirectiveMapForSchema(newSchema);
        var _iteratorNormalCompletion13 = true;
        var _didIteratorError13 = false;
        var _iteratorError13 = void 0;
        try {
          for (var _iterator13 = oldSchema.getDirectives()[Symbol.iterator](), _step13; !(_iteratorNormalCompletion13 = (_step13 = _iterator13.next()).done); _iteratorNormalCompletion13 = true) {
            var directive = _step13.value;
            if (!newSchemaDirectiveMap[directive.name]) {
              removedDirectives.push({
                type: BreakingChangeType.DIRECTIVE_REMOVED,
                description: "".concat(directive.name, " was removed")
              });
            }
          }
        } catch (err) {
          _didIteratorError13 = true;
          _iteratorError13 = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion13 && _iterator13.return != null) {
              _iterator13.return();
            }
          } finally {
            if (_didIteratorError13) {
              throw _iteratorError13;
            }
          }
        }
        return removedDirectives;
      }
      function findRemovedArgsForDirective(oldDirective, newDirective) {
        var removedArgs = [];
        var newArgMap = getArgumentMapForDirective(newDirective);
        var _iteratorNormalCompletion14 = true;
        var _didIteratorError14 = false;
        var _iteratorError14 = void 0;
        try {
          for (var _iterator14 = oldDirective.args[Symbol.iterator](), _step14; !(_iteratorNormalCompletion14 = (_step14 = _iterator14.next()).done); _iteratorNormalCompletion14 = true) {
            var arg = _step14.value;
            if (!newArgMap[arg.name]) {
              removedArgs.push(arg);
            }
          }
        } catch (err) {
          _didIteratorError14 = true;
          _iteratorError14 = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion14 && _iterator14.return != null) {
              _iterator14.return();
            }
          } finally {
            if (_didIteratorError14) {
              throw _iteratorError14;
            }
          }
        }
        return removedArgs;
      }
      function findRemovedDirectiveArgs(oldSchema, newSchema) {
        var removedDirectiveArgs = [];
        var oldSchemaDirectiveMap = getDirectiveMapForSchema(oldSchema);
        var _iteratorNormalCompletion15 = true;
        var _didIteratorError15 = false;
        var _iteratorError15 = void 0;
        try {
          for (var _iterator15 = newSchema.getDirectives()[Symbol.iterator](), _step15; !(_iteratorNormalCompletion15 = (_step15 = _iterator15.next()).done); _iteratorNormalCompletion15 = true) {
            var newDirective = _step15.value;
            var oldDirective = oldSchemaDirectiveMap[newDirective.name];
            if (!oldDirective) {
              continue;
            }
            var _iteratorNormalCompletion16 = true;
            var _didIteratorError16 = false;
            var _iteratorError16 = void 0;
            try {
              for (var _iterator16 = findRemovedArgsForDirective(oldDirective, newDirective)[Symbol.iterator](), _step16; !(_iteratorNormalCompletion16 = (_step16 = _iterator16.next()).done); _iteratorNormalCompletion16 = true) {
                var arg = _step16.value;
                removedDirectiveArgs.push({
                  type: BreakingChangeType.DIRECTIVE_ARG_REMOVED,
                  description: "".concat(arg.name, " was removed from ").concat(newDirective.name)
                });
              }
            } catch (err) {
              _didIteratorError16 = true;
              _iteratorError16 = err;
            } finally {
              try {
                if (!_iteratorNormalCompletion16 && _iterator16.return != null) {
                  _iterator16.return();
                }
              } finally {
                if (_didIteratorError16) {
                  throw _iteratorError16;
                }
              }
            }
          }
        } catch (err) {
          _didIteratorError15 = true;
          _iteratorError15 = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion15 && _iterator15.return != null) {
              _iterator15.return();
            }
          } finally {
            if (_didIteratorError15) {
              throw _iteratorError15;
            }
          }
        }
        return removedDirectiveArgs;
      }
      function findAddedArgsForDirective(oldDirective, newDirective) {
        var addedArgs = [];
        var oldArgMap = getArgumentMapForDirective(oldDirective);
        var _iteratorNormalCompletion17 = true;
        var _didIteratorError17 = false;
        var _iteratorError17 = void 0;
        try {
          for (var _iterator17 = newDirective.args[Symbol.iterator](), _step17; !(_iteratorNormalCompletion17 = (_step17 = _iterator17.next()).done); _iteratorNormalCompletion17 = true) {
            var arg = _step17.value;
            if (!oldArgMap[arg.name]) {
              addedArgs.push(arg);
            }
          }
        } catch (err) {
          _didIteratorError17 = true;
          _iteratorError17 = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion17 && _iterator17.return != null) {
              _iterator17.return();
            }
          } finally {
            if (_didIteratorError17) {
              throw _iteratorError17;
            }
          }
        }
        return addedArgs;
      }
      function findAddedNonNullDirectiveArgs(oldSchema, newSchema) {
        var addedNonNullableArgs = [];
        var oldSchemaDirectiveMap = getDirectiveMapForSchema(oldSchema);
        var _iteratorNormalCompletion18 = true;
        var _didIteratorError18 = false;
        var _iteratorError18 = void 0;
        try {
          for (var _iterator18 = newSchema.getDirectives()[Symbol.iterator](), _step18; !(_iteratorNormalCompletion18 = (_step18 = _iterator18.next()).done); _iteratorNormalCompletion18 = true) {
            var newDirective = _step18.value;
            var oldDirective = oldSchemaDirectiveMap[newDirective.name];
            if (!oldDirective) {
              continue;
            }
            var _iteratorNormalCompletion19 = true;
            var _didIteratorError19 = false;
            var _iteratorError19 = void 0;
            try {
              for (var _iterator19 = findAddedArgsForDirective(oldDirective, newDirective)[Symbol.iterator](), _step19; !(_iteratorNormalCompletion19 = (_step19 = _iterator19.next()).done); _iteratorNormalCompletion19 = true) {
                var arg = _step19.value;
                if ((0, _definition.isRequiredArgument)(arg)) {
                  addedNonNullableArgs.push({
                    type: BreakingChangeType.REQUIRED_DIRECTIVE_ARG_ADDED,
                    description: "A required arg ".concat(arg.name, " on directive ") + "".concat(newDirective.name, " was added")
                  });
                }
              }
            } catch (err) {
              _didIteratorError19 = true;
              _iteratorError19 = err;
            } finally {
              try {
                if (!_iteratorNormalCompletion19 && _iterator19.return != null) {
                  _iterator19.return();
                }
              } finally {
                if (_didIteratorError19) {
                  throw _iteratorError19;
                }
              }
            }
          }
        } catch (err) {
          _didIteratorError18 = true;
          _iteratorError18 = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion18 && _iterator18.return != null) {
              _iterator18.return();
            }
          } finally {
            if (_didIteratorError18) {
              throw _iteratorError18;
            }
          }
        }
        return addedNonNullableArgs;
      }
      function findRemovedLocationsForDirective(oldDirective, newDirective) {
        var removedLocations = [];
        var newLocationSet = new Set(newDirective.locations);
        var _iteratorNormalCompletion20 = true;
        var _didIteratorError20 = false;
        var _iteratorError20 = void 0;
        try {
          for (var _iterator20 = oldDirective.locations[Symbol.iterator](), _step20; !(_iteratorNormalCompletion20 = (_step20 = _iterator20.next()).done); _iteratorNormalCompletion20 = true) {
            var oldLocation = _step20.value;
            if (!newLocationSet.has(oldLocation)) {
              removedLocations.push(oldLocation);
            }
          }
        } catch (err) {
          _didIteratorError20 = true;
          _iteratorError20 = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion20 && _iterator20.return != null) {
              _iterator20.return();
            }
          } finally {
            if (_didIteratorError20) {
              throw _iteratorError20;
            }
          }
        }
        return removedLocations;
      }
      function findRemovedDirectiveLocations(oldSchema, newSchema) {
        var removedLocations = [];
        var oldSchemaDirectiveMap = getDirectiveMapForSchema(oldSchema);
        var _iteratorNormalCompletion21 = true;
        var _didIteratorError21 = false;
        var _iteratorError21 = void 0;
        try {
          for (var _iterator21 = newSchema.getDirectives()[Symbol.iterator](), _step21; !(_iteratorNormalCompletion21 = (_step21 = _iterator21.next()).done); _iteratorNormalCompletion21 = true) {
            var newDirective = _step21.value;
            var oldDirective = oldSchemaDirectiveMap[newDirective.name];
            if (!oldDirective) {
              continue;
            }
            var _iteratorNormalCompletion22 = true;
            var _didIteratorError22 = false;
            var _iteratorError22 = void 0;
            try {
              for (var _iterator22 = findRemovedLocationsForDirective(oldDirective, newDirective)[Symbol.iterator](), _step22; !(_iteratorNormalCompletion22 = (_step22 = _iterator22.next()).done); _iteratorNormalCompletion22 = true) {
                var location = _step22.value;
                removedLocations.push({
                  type: BreakingChangeType.DIRECTIVE_LOCATION_REMOVED,
                  description: "".concat(location, " was removed from ").concat(newDirective.name)
                });
              }
            } catch (err) {
              _didIteratorError22 = true;
              _iteratorError22 = err;
            } finally {
              try {
                if (!_iteratorNormalCompletion22 && _iterator22.return != null) {
                  _iterator22.return();
                }
              } finally {
                if (_didIteratorError22) {
                  throw _iteratorError22;
                }
              }
            }
          }
        } catch (err) {
          _didIteratorError21 = true;
          _iteratorError21 = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion21 && _iterator21.return != null) {
              _iterator21.return();
            }
          } finally {
            if (_didIteratorError21) {
              throw _iteratorError21;
            }
          }
        }
        return removedLocations;
      }
      function getDirectiveMapForSchema(schema2) {
        return (0, _keyMap.default)(schema2.getDirectives(), function(dir) {
          return dir.name;
        });
      }
      function getArgumentMapForDirective(directive) {
        return (0, _keyMap.default)(directive.args, function(arg) {
          return arg.name;
        });
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/findDeprecatedUsages.js
  var require_findDeprecatedUsages = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/findDeprecatedUsages.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      exports.findDeprecatedUsages = findDeprecatedUsages;
      var _GraphQLError = require_GraphQLError();
      var _visitor = require_visitor();
      var _definition = require_definition();
      var _TypeInfo = require_TypeInfo();
      function findDeprecatedUsages(schema2, ast) {
        var errors = [];
        var typeInfo = new _TypeInfo.TypeInfo(schema2);
        (0, _visitor.visit)(ast, (0, _visitor.visitWithTypeInfo)(typeInfo, {
          Field: function Field(node) {
            var fieldDef = typeInfo.getFieldDef();
            if (fieldDef && fieldDef.isDeprecated) {
              var parentType = typeInfo.getParentType();
              if (parentType) {
                var reason = fieldDef.deprecationReason;
                errors.push(new _GraphQLError.GraphQLError("The field ".concat(parentType.name, ".").concat(fieldDef.name, " is deprecated.") + (reason ? " " + reason : ""), [node]));
              }
            }
          },
          EnumValue: function EnumValue(node) {
            var enumVal = typeInfo.getEnumValue();
            if (enumVal && enumVal.isDeprecated) {
              var type = (0, _definition.getNamedType)(typeInfo.getInputType());
              if (type) {
                var reason = enumVal.deprecationReason;
                errors.push(new _GraphQLError.GraphQLError("The enum value ".concat(type.name, ".").concat(enumVal.name, " is deprecated.") + (reason ? " " + reason : ""), [node]));
              }
            }
          }
        }));
        return errors;
      }
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/index.js
  var require_utilities = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/utilities/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "getIntrospectionQuery", {
        enumerable: true,
        get: function get() {
          return _introspectionQuery.getIntrospectionQuery;
        }
      });
      Object.defineProperty(exports, "introspectionQuery", {
        enumerable: true,
        get: function get() {
          return _introspectionQuery.introspectionQuery;
        }
      });
      Object.defineProperty(exports, "getOperationAST", {
        enumerable: true,
        get: function get() {
          return _getOperationAST.getOperationAST;
        }
      });
      Object.defineProperty(exports, "getOperationRootType", {
        enumerable: true,
        get: function get() {
          return _getOperationRootType.getOperationRootType;
        }
      });
      Object.defineProperty(exports, "introspectionFromSchema", {
        enumerable: true,
        get: function get() {
          return _introspectionFromSchema.introspectionFromSchema;
        }
      });
      Object.defineProperty(exports, "buildClientSchema", {
        enumerable: true,
        get: function get() {
          return _buildClientSchema.buildClientSchema;
        }
      });
      Object.defineProperty(exports, "buildASTSchema", {
        enumerable: true,
        get: function get() {
          return _buildASTSchema.buildASTSchema;
        }
      });
      Object.defineProperty(exports, "buildSchema", {
        enumerable: true,
        get: function get() {
          return _buildASTSchema.buildSchema;
        }
      });
      Object.defineProperty(exports, "getDescription", {
        enumerable: true,
        get: function get() {
          return _buildASTSchema.getDescription;
        }
      });
      Object.defineProperty(exports, "extendSchema", {
        enumerable: true,
        get: function get() {
          return _extendSchema.extendSchema;
        }
      });
      Object.defineProperty(exports, "lexicographicSortSchema", {
        enumerable: true,
        get: function get() {
          return _lexicographicSortSchema.lexicographicSortSchema;
        }
      });
      Object.defineProperty(exports, "printSchema", {
        enumerable: true,
        get: function get() {
          return _schemaPrinter.printSchema;
        }
      });
      Object.defineProperty(exports, "printType", {
        enumerable: true,
        get: function get() {
          return _schemaPrinter.printType;
        }
      });
      Object.defineProperty(exports, "printIntrospectionSchema", {
        enumerable: true,
        get: function get() {
          return _schemaPrinter.printIntrospectionSchema;
        }
      });
      Object.defineProperty(exports, "typeFromAST", {
        enumerable: true,
        get: function get() {
          return _typeFromAST.typeFromAST;
        }
      });
      Object.defineProperty(exports, "valueFromAST", {
        enumerable: true,
        get: function get() {
          return _valueFromAST.valueFromAST;
        }
      });
      Object.defineProperty(exports, "valueFromASTUntyped", {
        enumerable: true,
        get: function get() {
          return _valueFromASTUntyped.valueFromASTUntyped;
        }
      });
      Object.defineProperty(exports, "astFromValue", {
        enumerable: true,
        get: function get() {
          return _astFromValue.astFromValue;
        }
      });
      Object.defineProperty(exports, "TypeInfo", {
        enumerable: true,
        get: function get() {
          return _TypeInfo.TypeInfo;
        }
      });
      Object.defineProperty(exports, "coerceValue", {
        enumerable: true,
        get: function get() {
          return _coerceValue.coerceValue;
        }
      });
      Object.defineProperty(exports, "isValidJSValue", {
        enumerable: true,
        get: function get() {
          return _isValidJSValue.isValidJSValue;
        }
      });
      Object.defineProperty(exports, "isValidLiteralValue", {
        enumerable: true,
        get: function get() {
          return _isValidLiteralValue.isValidLiteralValue;
        }
      });
      Object.defineProperty(exports, "concatAST", {
        enumerable: true,
        get: function get() {
          return _concatAST.concatAST;
        }
      });
      Object.defineProperty(exports, "separateOperations", {
        enumerable: true,
        get: function get() {
          return _separateOperations.separateOperations;
        }
      });
      Object.defineProperty(exports, "isEqualType", {
        enumerable: true,
        get: function get() {
          return _typeComparators.isEqualType;
        }
      });
      Object.defineProperty(exports, "isTypeSubTypeOf", {
        enumerable: true,
        get: function get() {
          return _typeComparators.isTypeSubTypeOf;
        }
      });
      Object.defineProperty(exports, "doTypesOverlap", {
        enumerable: true,
        get: function get() {
          return _typeComparators.doTypesOverlap;
        }
      });
      Object.defineProperty(exports, "assertValidName", {
        enumerable: true,
        get: function get() {
          return _assertValidName.assertValidName;
        }
      });
      Object.defineProperty(exports, "isValidNameError", {
        enumerable: true,
        get: function get() {
          return _assertValidName.isValidNameError;
        }
      });
      Object.defineProperty(exports, "BreakingChangeType", {
        enumerable: true,
        get: function get() {
          return _findBreakingChanges.BreakingChangeType;
        }
      });
      Object.defineProperty(exports, "DangerousChangeType", {
        enumerable: true,
        get: function get() {
          return _findBreakingChanges.DangerousChangeType;
        }
      });
      Object.defineProperty(exports, "findBreakingChanges", {
        enumerable: true,
        get: function get() {
          return _findBreakingChanges.findBreakingChanges;
        }
      });
      Object.defineProperty(exports, "findDangerousChanges", {
        enumerable: true,
        get: function get() {
          return _findBreakingChanges.findDangerousChanges;
        }
      });
      Object.defineProperty(exports, "findDeprecatedUsages", {
        enumerable: true,
        get: function get() {
          return _findDeprecatedUsages.findDeprecatedUsages;
        }
      });
      var _introspectionQuery = require_introspectionQuery();
      var _getOperationAST = require_getOperationAST();
      var _getOperationRootType = require_getOperationRootType();
      var _introspectionFromSchema = require_introspectionFromSchema();
      var _buildClientSchema = require_buildClientSchema();
      var _buildASTSchema = require_buildASTSchema();
      var _extendSchema = require_extendSchema();
      var _lexicographicSortSchema = require_lexicographicSortSchema();
      var _schemaPrinter = require_schemaPrinter();
      var _typeFromAST = require_typeFromAST();
      var _valueFromAST = require_valueFromAST();
      var _valueFromASTUntyped = require_valueFromASTUntyped();
      var _astFromValue = require_astFromValue();
      var _TypeInfo = require_TypeInfo();
      var _coerceValue = require_coerceValue();
      var _isValidJSValue = require_isValidJSValue();
      var _isValidLiteralValue = require_isValidLiteralValue();
      var _concatAST = require_concatAST();
      var _separateOperations = require_separateOperations();
      var _typeComparators = require_typeComparators();
      var _assertValidName = require_assertValidName();
      var _findBreakingChanges = require_findBreakingChanges();
      var _findDeprecatedUsages = require_findDeprecatedUsages();
    }
  });

  // ../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/index.js
  var require_graphql2 = __commonJS({
    "../../../../../tmp/claude-0/-home-user-Tiller-Demo/8a179ae1-9872-51ea-96a1-fe173a83bdf6/scratchpad/gql/node_modules/graphql/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "graphql", {
        enumerable: true,
        get: function get() {
          return _graphql.graphql;
        }
      });
      Object.defineProperty(exports, "graphqlSync", {
        enumerable: true,
        get: function get() {
          return _graphql.graphqlSync;
        }
      });
      Object.defineProperty(exports, "GraphQLSchema", {
        enumerable: true,
        get: function get() {
          return _type.GraphQLSchema;
        }
      });
      Object.defineProperty(exports, "GraphQLScalarType", {
        enumerable: true,
        get: function get() {
          return _type.GraphQLScalarType;
        }
      });
      Object.defineProperty(exports, "GraphQLObjectType", {
        enumerable: true,
        get: function get() {
          return _type.GraphQLObjectType;
        }
      });
      Object.defineProperty(exports, "GraphQLInterfaceType", {
        enumerable: true,
        get: function get() {
          return _type.GraphQLInterfaceType;
        }
      });
      Object.defineProperty(exports, "GraphQLUnionType", {
        enumerable: true,
        get: function get() {
          return _type.GraphQLUnionType;
        }
      });
      Object.defineProperty(exports, "GraphQLEnumType", {
        enumerable: true,
        get: function get() {
          return _type.GraphQLEnumType;
        }
      });
      Object.defineProperty(exports, "GraphQLInputObjectType", {
        enumerable: true,
        get: function get() {
          return _type.GraphQLInputObjectType;
        }
      });
      Object.defineProperty(exports, "GraphQLList", {
        enumerable: true,
        get: function get() {
          return _type.GraphQLList;
        }
      });
      Object.defineProperty(exports, "GraphQLNonNull", {
        enumerable: true,
        get: function get() {
          return _type.GraphQLNonNull;
        }
      });
      Object.defineProperty(exports, "GraphQLDirective", {
        enumerable: true,
        get: function get() {
          return _type.GraphQLDirective;
        }
      });
      Object.defineProperty(exports, "TypeKind", {
        enumerable: true,
        get: function get() {
          return _type.TypeKind;
        }
      });
      Object.defineProperty(exports, "specifiedScalarTypes", {
        enumerable: true,
        get: function get() {
          return _type.specifiedScalarTypes;
        }
      });
      Object.defineProperty(exports, "GraphQLInt", {
        enumerable: true,
        get: function get() {
          return _type.GraphQLInt;
        }
      });
      Object.defineProperty(exports, "GraphQLFloat", {
        enumerable: true,
        get: function get() {
          return _type.GraphQLFloat;
        }
      });
      Object.defineProperty(exports, "GraphQLString", {
        enumerable: true,
        get: function get() {
          return _type.GraphQLString;
        }
      });
      Object.defineProperty(exports, "GraphQLBoolean", {
        enumerable: true,
        get: function get() {
          return _type.GraphQLBoolean;
        }
      });
      Object.defineProperty(exports, "GraphQLID", {
        enumerable: true,
        get: function get() {
          return _type.GraphQLID;
        }
      });
      Object.defineProperty(exports, "specifiedDirectives", {
        enumerable: true,
        get: function get() {
          return _type.specifiedDirectives;
        }
      });
      Object.defineProperty(exports, "GraphQLIncludeDirective", {
        enumerable: true,
        get: function get() {
          return _type.GraphQLIncludeDirective;
        }
      });
      Object.defineProperty(exports, "GraphQLSkipDirective", {
        enumerable: true,
        get: function get() {
          return _type.GraphQLSkipDirective;
        }
      });
      Object.defineProperty(exports, "GraphQLDeprecatedDirective", {
        enumerable: true,
        get: function get() {
          return _type.GraphQLDeprecatedDirective;
        }
      });
      Object.defineProperty(exports, "DEFAULT_DEPRECATION_REASON", {
        enumerable: true,
        get: function get() {
          return _type.DEFAULT_DEPRECATION_REASON;
        }
      });
      Object.defineProperty(exports, "SchemaMetaFieldDef", {
        enumerable: true,
        get: function get() {
          return _type.SchemaMetaFieldDef;
        }
      });
      Object.defineProperty(exports, "TypeMetaFieldDef", {
        enumerable: true,
        get: function get() {
          return _type.TypeMetaFieldDef;
        }
      });
      Object.defineProperty(exports, "TypeNameMetaFieldDef", {
        enumerable: true,
        get: function get() {
          return _type.TypeNameMetaFieldDef;
        }
      });
      Object.defineProperty(exports, "introspectionTypes", {
        enumerable: true,
        get: function get() {
          return _type.introspectionTypes;
        }
      });
      Object.defineProperty(exports, "__Schema", {
        enumerable: true,
        get: function get() {
          return _type.__Schema;
        }
      });
      Object.defineProperty(exports, "__Directive", {
        enumerable: true,
        get: function get() {
          return _type.__Directive;
        }
      });
      Object.defineProperty(exports, "__DirectiveLocation", {
        enumerable: true,
        get: function get() {
          return _type.__DirectiveLocation;
        }
      });
      Object.defineProperty(exports, "__Type", {
        enumerable: true,
        get: function get() {
          return _type.__Type;
        }
      });
      Object.defineProperty(exports, "__Field", {
        enumerable: true,
        get: function get() {
          return _type.__Field;
        }
      });
      Object.defineProperty(exports, "__InputValue", {
        enumerable: true,
        get: function get() {
          return _type.__InputValue;
        }
      });
      Object.defineProperty(exports, "__EnumValue", {
        enumerable: true,
        get: function get() {
          return _type.__EnumValue;
        }
      });
      Object.defineProperty(exports, "__TypeKind", {
        enumerable: true,
        get: function get() {
          return _type.__TypeKind;
        }
      });
      Object.defineProperty(exports, "isSchema", {
        enumerable: true,
        get: function get() {
          return _type.isSchema;
        }
      });
      Object.defineProperty(exports, "isDirective", {
        enumerable: true,
        get: function get() {
          return _type.isDirective;
        }
      });
      Object.defineProperty(exports, "isType", {
        enumerable: true,
        get: function get() {
          return _type.isType;
        }
      });
      Object.defineProperty(exports, "isScalarType", {
        enumerable: true,
        get: function get() {
          return _type.isScalarType;
        }
      });
      Object.defineProperty(exports, "isObjectType", {
        enumerable: true,
        get: function get() {
          return _type.isObjectType;
        }
      });
      Object.defineProperty(exports, "isInterfaceType", {
        enumerable: true,
        get: function get() {
          return _type.isInterfaceType;
        }
      });
      Object.defineProperty(exports, "isUnionType", {
        enumerable: true,
        get: function get() {
          return _type.isUnionType;
        }
      });
      Object.defineProperty(exports, "isEnumType", {
        enumerable: true,
        get: function get() {
          return _type.isEnumType;
        }
      });
      Object.defineProperty(exports, "isInputObjectType", {
        enumerable: true,
        get: function get() {
          return _type.isInputObjectType;
        }
      });
      Object.defineProperty(exports, "isListType", {
        enumerable: true,
        get: function get() {
          return _type.isListType;
        }
      });
      Object.defineProperty(exports, "isNonNullType", {
        enumerable: true,
        get: function get() {
          return _type.isNonNullType;
        }
      });
      Object.defineProperty(exports, "isInputType", {
        enumerable: true,
        get: function get() {
          return _type.isInputType;
        }
      });
      Object.defineProperty(exports, "isOutputType", {
        enumerable: true,
        get: function get() {
          return _type.isOutputType;
        }
      });
      Object.defineProperty(exports, "isLeafType", {
        enumerable: true,
        get: function get() {
          return _type.isLeafType;
        }
      });
      Object.defineProperty(exports, "isCompositeType", {
        enumerable: true,
        get: function get() {
          return _type.isCompositeType;
        }
      });
      Object.defineProperty(exports, "isAbstractType", {
        enumerable: true,
        get: function get() {
          return _type.isAbstractType;
        }
      });
      Object.defineProperty(exports, "isWrappingType", {
        enumerable: true,
        get: function get() {
          return _type.isWrappingType;
        }
      });
      Object.defineProperty(exports, "isNullableType", {
        enumerable: true,
        get: function get() {
          return _type.isNullableType;
        }
      });
      Object.defineProperty(exports, "isNamedType", {
        enumerable: true,
        get: function get() {
          return _type.isNamedType;
        }
      });
      Object.defineProperty(exports, "isRequiredArgument", {
        enumerable: true,
        get: function get() {
          return _type.isRequiredArgument;
        }
      });
      Object.defineProperty(exports, "isRequiredInputField", {
        enumerable: true,
        get: function get() {
          return _type.isRequiredInputField;
        }
      });
      Object.defineProperty(exports, "isSpecifiedScalarType", {
        enumerable: true,
        get: function get() {
          return _type.isSpecifiedScalarType;
        }
      });
      Object.defineProperty(exports, "isIntrospectionType", {
        enumerable: true,
        get: function get() {
          return _type.isIntrospectionType;
        }
      });
      Object.defineProperty(exports, "isSpecifiedDirective", {
        enumerable: true,
        get: function get() {
          return _type.isSpecifiedDirective;
        }
      });
      Object.defineProperty(exports, "assertSchema", {
        enumerable: true,
        get: function get() {
          return _type.assertSchema;
        }
      });
      Object.defineProperty(exports, "assertDirective", {
        enumerable: true,
        get: function get() {
          return _type.assertDirective;
        }
      });
      Object.defineProperty(exports, "assertType", {
        enumerable: true,
        get: function get() {
          return _type.assertType;
        }
      });
      Object.defineProperty(exports, "assertScalarType", {
        enumerable: true,
        get: function get() {
          return _type.assertScalarType;
        }
      });
      Object.defineProperty(exports, "assertObjectType", {
        enumerable: true,
        get: function get() {
          return _type.assertObjectType;
        }
      });
      Object.defineProperty(exports, "assertInterfaceType", {
        enumerable: true,
        get: function get() {
          return _type.assertInterfaceType;
        }
      });
      Object.defineProperty(exports, "assertUnionType", {
        enumerable: true,
        get: function get() {
          return _type.assertUnionType;
        }
      });
      Object.defineProperty(exports, "assertEnumType", {
        enumerable: true,
        get: function get() {
          return _type.assertEnumType;
        }
      });
      Object.defineProperty(exports, "assertInputObjectType", {
        enumerable: true,
        get: function get() {
          return _type.assertInputObjectType;
        }
      });
      Object.defineProperty(exports, "assertListType", {
        enumerable: true,
        get: function get() {
          return _type.assertListType;
        }
      });
      Object.defineProperty(exports, "assertNonNullType", {
        enumerable: true,
        get: function get() {
          return _type.assertNonNullType;
        }
      });
      Object.defineProperty(exports, "assertInputType", {
        enumerable: true,
        get: function get() {
          return _type.assertInputType;
        }
      });
      Object.defineProperty(exports, "assertOutputType", {
        enumerable: true,
        get: function get() {
          return _type.assertOutputType;
        }
      });
      Object.defineProperty(exports, "assertLeafType", {
        enumerable: true,
        get: function get() {
          return _type.assertLeafType;
        }
      });
      Object.defineProperty(exports, "assertCompositeType", {
        enumerable: true,
        get: function get() {
          return _type.assertCompositeType;
        }
      });
      Object.defineProperty(exports, "assertAbstractType", {
        enumerable: true,
        get: function get() {
          return _type.assertAbstractType;
        }
      });
      Object.defineProperty(exports, "assertWrappingType", {
        enumerable: true,
        get: function get() {
          return _type.assertWrappingType;
        }
      });
      Object.defineProperty(exports, "assertNullableType", {
        enumerable: true,
        get: function get() {
          return _type.assertNullableType;
        }
      });
      Object.defineProperty(exports, "assertNamedType", {
        enumerable: true,
        get: function get() {
          return _type.assertNamedType;
        }
      });
      Object.defineProperty(exports, "getNullableType", {
        enumerable: true,
        get: function get() {
          return _type.getNullableType;
        }
      });
      Object.defineProperty(exports, "getNamedType", {
        enumerable: true,
        get: function get() {
          return _type.getNamedType;
        }
      });
      Object.defineProperty(exports, "validateSchema", {
        enumerable: true,
        get: function get() {
          return _type.validateSchema;
        }
      });
      Object.defineProperty(exports, "assertValidSchema", {
        enumerable: true,
        get: function get() {
          return _type.assertValidSchema;
        }
      });
      Object.defineProperty(exports, "Source", {
        enumerable: true,
        get: function get() {
          return _language.Source;
        }
      });
      Object.defineProperty(exports, "getLocation", {
        enumerable: true,
        get: function get() {
          return _language.getLocation;
        }
      });
      Object.defineProperty(exports, "parse", {
        enumerable: true,
        get: function get() {
          return _language.parse;
        }
      });
      Object.defineProperty(exports, "parseValue", {
        enumerable: true,
        get: function get() {
          return _language.parseValue;
        }
      });
      Object.defineProperty(exports, "parseType", {
        enumerable: true,
        get: function get() {
          return _language.parseType;
        }
      });
      Object.defineProperty(exports, "print", {
        enumerable: true,
        get: function get() {
          return _language.print;
        }
      });
      Object.defineProperty(exports, "visit", {
        enumerable: true,
        get: function get() {
          return _language.visit;
        }
      });
      Object.defineProperty(exports, "visitInParallel", {
        enumerable: true,
        get: function get() {
          return _language.visitInParallel;
        }
      });
      Object.defineProperty(exports, "visitWithTypeInfo", {
        enumerable: true,
        get: function get() {
          return _language.visitWithTypeInfo;
        }
      });
      Object.defineProperty(exports, "getVisitFn", {
        enumerable: true,
        get: function get() {
          return _language.getVisitFn;
        }
      });
      Object.defineProperty(exports, "Kind", {
        enumerable: true,
        get: function get() {
          return _language.Kind;
        }
      });
      Object.defineProperty(exports, "TokenKind", {
        enumerable: true,
        get: function get() {
          return _language.TokenKind;
        }
      });
      Object.defineProperty(exports, "DirectiveLocation", {
        enumerable: true,
        get: function get() {
          return _language.DirectiveLocation;
        }
      });
      Object.defineProperty(exports, "BREAK", {
        enumerable: true,
        get: function get() {
          return _language.BREAK;
        }
      });
      Object.defineProperty(exports, "isDefinitionNode", {
        enumerable: true,
        get: function get() {
          return _language.isDefinitionNode;
        }
      });
      Object.defineProperty(exports, "isExecutableDefinitionNode", {
        enumerable: true,
        get: function get() {
          return _language.isExecutableDefinitionNode;
        }
      });
      Object.defineProperty(exports, "isSelectionNode", {
        enumerable: true,
        get: function get() {
          return _language.isSelectionNode;
        }
      });
      Object.defineProperty(exports, "isValueNode", {
        enumerable: true,
        get: function get() {
          return _language.isValueNode;
        }
      });
      Object.defineProperty(exports, "isTypeNode", {
        enumerable: true,
        get: function get() {
          return _language.isTypeNode;
        }
      });
      Object.defineProperty(exports, "isTypeSystemDefinitionNode", {
        enumerable: true,
        get: function get() {
          return _language.isTypeSystemDefinitionNode;
        }
      });
      Object.defineProperty(exports, "isTypeDefinitionNode", {
        enumerable: true,
        get: function get() {
          return _language.isTypeDefinitionNode;
        }
      });
      Object.defineProperty(exports, "isTypeSystemExtensionNode", {
        enumerable: true,
        get: function get() {
          return _language.isTypeSystemExtensionNode;
        }
      });
      Object.defineProperty(exports, "isTypeExtensionNode", {
        enumerable: true,
        get: function get() {
          return _language.isTypeExtensionNode;
        }
      });
      Object.defineProperty(exports, "execute", {
        enumerable: true,
        get: function get() {
          return _execution.execute;
        }
      });
      Object.defineProperty(exports, "defaultFieldResolver", {
        enumerable: true,
        get: function get() {
          return _execution.defaultFieldResolver;
        }
      });
      Object.defineProperty(exports, "responsePathAsArray", {
        enumerable: true,
        get: function get() {
          return _execution.responsePathAsArray;
        }
      });
      Object.defineProperty(exports, "getDirectiveValues", {
        enumerable: true,
        get: function get() {
          return _execution.getDirectiveValues;
        }
      });
      Object.defineProperty(exports, "subscribe", {
        enumerable: true,
        get: function get() {
          return _subscription.subscribe;
        }
      });
      Object.defineProperty(exports, "createSourceEventStream", {
        enumerable: true,
        get: function get() {
          return _subscription.createSourceEventStream;
        }
      });
      Object.defineProperty(exports, "validate", {
        enumerable: true,
        get: function get() {
          return _validation.validate;
        }
      });
      Object.defineProperty(exports, "ValidationContext", {
        enumerable: true,
        get: function get() {
          return _validation.ValidationContext;
        }
      });
      Object.defineProperty(exports, "specifiedRules", {
        enumerable: true,
        get: function get() {
          return _validation.specifiedRules;
        }
      });
      Object.defineProperty(exports, "FieldsOnCorrectTypeRule", {
        enumerable: true,
        get: function get() {
          return _validation.FieldsOnCorrectTypeRule;
        }
      });
      Object.defineProperty(exports, "FragmentsOnCompositeTypesRule", {
        enumerable: true,
        get: function get() {
          return _validation.FragmentsOnCompositeTypesRule;
        }
      });
      Object.defineProperty(exports, "KnownArgumentNamesRule", {
        enumerable: true,
        get: function get() {
          return _validation.KnownArgumentNamesRule;
        }
      });
      Object.defineProperty(exports, "KnownDirectivesRule", {
        enumerable: true,
        get: function get() {
          return _validation.KnownDirectivesRule;
        }
      });
      Object.defineProperty(exports, "KnownFragmentNamesRule", {
        enumerable: true,
        get: function get() {
          return _validation.KnownFragmentNamesRule;
        }
      });
      Object.defineProperty(exports, "KnownTypeNamesRule", {
        enumerable: true,
        get: function get() {
          return _validation.KnownTypeNamesRule;
        }
      });
      Object.defineProperty(exports, "LoneAnonymousOperationRule", {
        enumerable: true,
        get: function get() {
          return _validation.LoneAnonymousOperationRule;
        }
      });
      Object.defineProperty(exports, "NoFragmentCyclesRule", {
        enumerable: true,
        get: function get() {
          return _validation.NoFragmentCyclesRule;
        }
      });
      Object.defineProperty(exports, "NoUndefinedVariablesRule", {
        enumerable: true,
        get: function get() {
          return _validation.NoUndefinedVariablesRule;
        }
      });
      Object.defineProperty(exports, "NoUnusedFragmentsRule", {
        enumerable: true,
        get: function get() {
          return _validation.NoUnusedFragmentsRule;
        }
      });
      Object.defineProperty(exports, "NoUnusedVariablesRule", {
        enumerable: true,
        get: function get() {
          return _validation.NoUnusedVariablesRule;
        }
      });
      Object.defineProperty(exports, "OverlappingFieldsCanBeMergedRule", {
        enumerable: true,
        get: function get() {
          return _validation.OverlappingFieldsCanBeMergedRule;
        }
      });
      Object.defineProperty(exports, "PossibleFragmentSpreadsRule", {
        enumerable: true,
        get: function get() {
          return _validation.PossibleFragmentSpreadsRule;
        }
      });
      Object.defineProperty(exports, "ProvidedRequiredArgumentsRule", {
        enumerable: true,
        get: function get() {
          return _validation.ProvidedRequiredArgumentsRule;
        }
      });
      Object.defineProperty(exports, "ScalarLeafsRule", {
        enumerable: true,
        get: function get() {
          return _validation.ScalarLeafsRule;
        }
      });
      Object.defineProperty(exports, "SingleFieldSubscriptionsRule", {
        enumerable: true,
        get: function get() {
          return _validation.SingleFieldSubscriptionsRule;
        }
      });
      Object.defineProperty(exports, "UniqueArgumentNamesRule", {
        enumerable: true,
        get: function get() {
          return _validation.UniqueArgumentNamesRule;
        }
      });
      Object.defineProperty(exports, "UniqueDirectivesPerLocationRule", {
        enumerable: true,
        get: function get() {
          return _validation.UniqueDirectivesPerLocationRule;
        }
      });
      Object.defineProperty(exports, "UniqueFragmentNamesRule", {
        enumerable: true,
        get: function get() {
          return _validation.UniqueFragmentNamesRule;
        }
      });
      Object.defineProperty(exports, "UniqueInputFieldNamesRule", {
        enumerable: true,
        get: function get() {
          return _validation.UniqueInputFieldNamesRule;
        }
      });
      Object.defineProperty(exports, "UniqueOperationNamesRule", {
        enumerable: true,
        get: function get() {
          return _validation.UniqueOperationNamesRule;
        }
      });
      Object.defineProperty(exports, "UniqueVariableNamesRule", {
        enumerable: true,
        get: function get() {
          return _validation.UniqueVariableNamesRule;
        }
      });
      Object.defineProperty(exports, "ValuesOfCorrectTypeRule", {
        enumerable: true,
        get: function get() {
          return _validation.ValuesOfCorrectTypeRule;
        }
      });
      Object.defineProperty(exports, "VariablesAreInputTypesRule", {
        enumerable: true,
        get: function get() {
          return _validation.VariablesAreInputTypesRule;
        }
      });
      Object.defineProperty(exports, "VariablesInAllowedPositionRule", {
        enumerable: true,
        get: function get() {
          return _validation.VariablesInAllowedPositionRule;
        }
      });
      Object.defineProperty(exports, "GraphQLError", {
        enumerable: true,
        get: function get() {
          return _error.GraphQLError;
        }
      });
      Object.defineProperty(exports, "formatError", {
        enumerable: true,
        get: function get() {
          return _error.formatError;
        }
      });
      Object.defineProperty(exports, "printError", {
        enumerable: true,
        get: function get() {
          return _error.printError;
        }
      });
      Object.defineProperty(exports, "getIntrospectionQuery", {
        enumerable: true,
        get: function get() {
          return _utilities.getIntrospectionQuery;
        }
      });
      Object.defineProperty(exports, "introspectionQuery", {
        enumerable: true,
        get: function get() {
          return _utilities.introspectionQuery;
        }
      });
      Object.defineProperty(exports, "getOperationAST", {
        enumerable: true,
        get: function get() {
          return _utilities.getOperationAST;
        }
      });
      Object.defineProperty(exports, "getOperationRootType", {
        enumerable: true,
        get: function get() {
          return _utilities.getOperationRootType;
        }
      });
      Object.defineProperty(exports, "introspectionFromSchema", {
        enumerable: true,
        get: function get() {
          return _utilities.introspectionFromSchema;
        }
      });
      Object.defineProperty(exports, "buildClientSchema", {
        enumerable: true,
        get: function get() {
          return _utilities.buildClientSchema;
        }
      });
      Object.defineProperty(exports, "buildASTSchema", {
        enumerable: true,
        get: function get() {
          return _utilities.buildASTSchema;
        }
      });
      Object.defineProperty(exports, "buildSchema", {
        enumerable: true,
        get: function get() {
          return _utilities.buildSchema;
        }
      });
      Object.defineProperty(exports, "getDescription", {
        enumerable: true,
        get: function get() {
          return _utilities.getDescription;
        }
      });
      Object.defineProperty(exports, "extendSchema", {
        enumerable: true,
        get: function get() {
          return _utilities.extendSchema;
        }
      });
      Object.defineProperty(exports, "lexicographicSortSchema", {
        enumerable: true,
        get: function get() {
          return _utilities.lexicographicSortSchema;
        }
      });
      Object.defineProperty(exports, "printSchema", {
        enumerable: true,
        get: function get() {
          return _utilities.printSchema;
        }
      });
      Object.defineProperty(exports, "printIntrospectionSchema", {
        enumerable: true,
        get: function get() {
          return _utilities.printIntrospectionSchema;
        }
      });
      Object.defineProperty(exports, "printType", {
        enumerable: true,
        get: function get() {
          return _utilities.printType;
        }
      });
      Object.defineProperty(exports, "typeFromAST", {
        enumerable: true,
        get: function get() {
          return _utilities.typeFromAST;
        }
      });
      Object.defineProperty(exports, "valueFromAST", {
        enumerable: true,
        get: function get() {
          return _utilities.valueFromAST;
        }
      });
      Object.defineProperty(exports, "valueFromASTUntyped", {
        enumerable: true,
        get: function get() {
          return _utilities.valueFromASTUntyped;
        }
      });
      Object.defineProperty(exports, "astFromValue", {
        enumerable: true,
        get: function get() {
          return _utilities.astFromValue;
        }
      });
      Object.defineProperty(exports, "TypeInfo", {
        enumerable: true,
        get: function get() {
          return _utilities.TypeInfo;
        }
      });
      Object.defineProperty(exports, "coerceValue", {
        enumerable: true,
        get: function get() {
          return _utilities.coerceValue;
        }
      });
      Object.defineProperty(exports, "isValidJSValue", {
        enumerable: true,
        get: function get() {
          return _utilities.isValidJSValue;
        }
      });
      Object.defineProperty(exports, "isValidLiteralValue", {
        enumerable: true,
        get: function get() {
          return _utilities.isValidLiteralValue;
        }
      });
      Object.defineProperty(exports, "concatAST", {
        enumerable: true,
        get: function get() {
          return _utilities.concatAST;
        }
      });
      Object.defineProperty(exports, "separateOperations", {
        enumerable: true,
        get: function get() {
          return _utilities.separateOperations;
        }
      });
      Object.defineProperty(exports, "isEqualType", {
        enumerable: true,
        get: function get() {
          return _utilities.isEqualType;
        }
      });
      Object.defineProperty(exports, "isTypeSubTypeOf", {
        enumerable: true,
        get: function get() {
          return _utilities.isTypeSubTypeOf;
        }
      });
      Object.defineProperty(exports, "doTypesOverlap", {
        enumerable: true,
        get: function get() {
          return _utilities.doTypesOverlap;
        }
      });
      Object.defineProperty(exports, "assertValidName", {
        enumerable: true,
        get: function get() {
          return _utilities.assertValidName;
        }
      });
      Object.defineProperty(exports, "isValidNameError", {
        enumerable: true,
        get: function get() {
          return _utilities.isValidNameError;
        }
      });
      Object.defineProperty(exports, "findBreakingChanges", {
        enumerable: true,
        get: function get() {
          return _utilities.findBreakingChanges;
        }
      });
      Object.defineProperty(exports, "findDangerousChanges", {
        enumerable: true,
        get: function get() {
          return _utilities.findDangerousChanges;
        }
      });
      Object.defineProperty(exports, "BreakingChangeType", {
        enumerable: true,
        get: function get() {
          return _utilities.BreakingChangeType;
        }
      });
      Object.defineProperty(exports, "DangerousChangeType", {
        enumerable: true,
        get: function get() {
          return _utilities.DangerousChangeType;
        }
      });
      Object.defineProperty(exports, "findDeprecatedUsages", {
        enumerable: true,
        get: function get() {
          return _utilities.findDeprecatedUsages;
        }
      });
      var _graphql = require_graphql();
      var _type = require_type();
      var _language = require_language();
      var _execution = require_execution();
      var _subscription = require_subscription();
      var _validation = require_validation();
      var _error = require_error();
      var _utilities = require_utilities();
    }
  });

  // ../graphql/schema.graphql
  var require_schema2 = __commonJS({
    "../graphql/schema.graphql"(exports, module) {
      module.exports = "scalar DateTime\nscalar Double\n\n# An object with an ID\ninterface Node {\n  id: ID! # The id of the object.\n}\n\nschema {\n  query: Query\n  mutation: Mutation\n}\n\ntype Query { \n  viewer: User\n}\n\ntype Mutation {\n  createTimer(input: CreateTimerInput!): CreateTimerMutationPayload\n  updateTimer(input: UpdateTimerInput!): UpdateTimerMutationPayload\n  createTimeslot(input: CreateTimeslotInput!): CreateTimeslotMutationPayload\n  updateTimeslot(input: UpdateTimeslotInput!): UpdateTimeslotMutationPayload\n  deleteTimeslot(input: DeleteTimeslotInput!): DeleteTimeslotMutationPayload\n  bulkUpdateTimers(input: BulkUpdateTimersInput!): BulkUpdatesTimersMutationPayload\n  upsertIntegryBundle(input: UpsertIntegryBundleInput!): UpsertIntegryBundleMutationPayload\n  unsyncIntegration(input: UnsyncIntegrationInput!): UnsyncIntegrationPayload\n}\n\n\n# /*\n#   Objects \n# */\ntype User implements Node {\n  id: ID!\n  timers(start: String, end: String, isArchived: Boolean): [Timer!]!\n  integryUser: IntegryUser!\n}\n\ntype Timer implements Node {\n  id: ID!\n  auth0UserId: String\n  parentTimerId: ID\n  name: String\n  isVisibleInHud: Boolean\n  isArchived: Boolean\n  isBillable: Boolean\n  isTrackable: Boolean\n  timeBudgetTotal: Float\n  sortIndex: Int\n  colour: String\n  providerId: String \n  providerUserId: String\n  providerEntityId: String\n  providerEntityType: String\n  providerLogoUrl: String\n  timeslots: [Timeslot!]!\n}\n\ntype Timeslot implements Node {\n  id: ID!\n  timerId: ID!\n  start: DateTime!\n  end: DateTime\n  comment: String\n  providerId: String \n  providerUserId: String\n  providerEntityId: String\n}\n\ntype TimeslotDeleted implements Node {\n  id: ID!\n  numDeletedTimeslots: Int\n}\n\n# -- Integry Types\ntype IntegryUser implements Node {\n  id: ID!\n  appSdkUrl: String\n  appKey: String\n  userId: String\n  hash: String\n  bundleId: String\n  bundleInstanceId: String\n}\n\ntype IntegryBundleInstance implements Node {\n  id: ID!\n  bundleInstanceId: String\n}\n\n# /*\n#   Mutations \n# */\n\n# -- Update Timer \ninput CreateTimerInput {\n  parentTimerId: ID\n  name: String\n  isVisibleInHud: Boolean\n  isArchived: Boolean\n  isBillable: Boolean\n  timeBudgetTotal: Float\n  sortIndex: Int\n  colour: String\n  clientMutationId: String\n}\n\ntype CreateTimerMutationPayload {\n  createdTimer: Timer\n  clientMutationId: String\n}\n\n# -- Update Timer \ninput UpdateTimerInput {\n  id: ID!\n  parentTimerId: ID\n  name: String\n  isVisibleInHud: Boolean\n  isArchived: Boolean\n  isBillable: Boolean\n  timeBudgetTotal: Float\n  sortIndex: Int\n  colour: String\n  clientMutationId: String\n}\n\ntype UpdateTimerMutationPayload {\n  updatedTimer: Timer\n  clientMutationId: String\n}\n\n# --- Timer bulk updates\ninput BulkUpdateTimersInput {\n  clientMutationId: String\n  timersToUpdate: [UpdateTimerInput!]!\n}\n\ntype BulkUpdatesTimersMutationPayload {\n  updatedTimers: [Timer!]!\n  clientMutationId: String\n}\n\n\n# -- Create Timeslot\ninput CreateTimeslotInput {\n  timerId: ID!\n  start: String!\n  end: String\n  comment: String\n  clientMutationId: String\n}\n\ntype CreateTimeslotMutationPayload {\n  createdTimeslot: Timeslot\n  clientMutationId: String\n}\n\n# -- Update Timeslot\ninput UpdateTimeslotInput {\n  id: ID!\n  timerId: ID!\n  start: String!\n  end: String\n  comment: String\n  clientMutationId: String\n}\n\ntype UpdateTimeslotMutationPayload {\n  updatedTimeslot: Timeslot\n  clientMutationId: String\n}\n\n# -- Delete Timeslot\ninput DeleteTimeslotInput {\n  id: ID!\n  clientMutationId: String\n}\n\ntype DeleteTimeslotMutationPayload {\n  deletedTimeslot: TimeslotDeleted\n  clientMutationId: String\n}\n\n# -- Upsert Integry Mutation\ninput IntegryBundleInstanceInput {\n  id: ID!\n  bundleInstanceId: String\n}\n\ninput UpsertIntegryBundleInput {\n  integryBundle: IntegryBundleInstanceInput\n  clientMutationId: String\n}\n\ntype UpsertIntegryBundleMutationPayload {\n  upserted: IntegryBundleInstance\n  clientMutationId: String\n}\n\n# Unsync\ninput UnsyncIntegrationInput {\n  clientMutationId: String\n  providerId: String\n}\n\ntype UnsyncedIntegration {\n  providerId: String\n  numUnsyncedTimers: Int\n  numUnsyncedTimeslots: Int\n}\n\ntype UnsyncIntegrationPayload {\n  clientMutationId: String\n  unsyncedIntegration: UnsyncedIntegration\n  \n}\n\n\n";
    }
  });

  // mock-browser-entry.js
  var { buildSchema, graphql } = require_graphql2();
  var sdl = require_schema2();
  var schema = buildSchema(sdl);
  var USER_ID = "user-1";
  var PALETTE = {
    blue: "#137CBD",
    green: "#0F9960",
    orange: "#D9822B",
    red: "#DB3737",
    violet: "#8F398F",
    teal: "#00B3A4"
  };
  var TIMER_DEFS = [
    { name: "Acme Corp \u2014 Website Redesign", colour: PALETTE.blue, billable: true, budget: 144e3, visible: true },
    { name: "Beta Labs \u2014 Mobile App", colour: PALETTE.green, billable: true, budget: 108e3, visible: true },
    { name: "Client Calls & Meetings", colour: PALETTE.orange, billable: true, budget: 36e3, visible: true },
    { name: "Internal \u2014 Admin & Email", colour: PALETTE.violet, billable: false, budget: 0, visible: true },
    { name: "Learning & Development", colour: PALETTE.teal, billable: false, budget: 18e3, visible: true },
    { name: "Old Retainer (archived)", colour: PALETTE.red, billable: true, budget: 0, visible: false, archived: true }
  ];
  var COMMENTS = [
    "Drafting components",
    "Design review",
    "Bug triage",
    "Pairing session",
    "Standup + planning",
    "Client feedback",
    "Refactoring",
    "Writing tests",
    "Docs & notes",
    "Email & Slack"
  ];
  function iso(d) {
    return new Date(d).toISOString();
  }
  var SLOT_SEQ = 1;
  function buildStore() {
    const now = /* @__PURE__ */ new Date();
    const timers = TIMER_DEFS.map((def, i) => {
      const id = `timer-${i + 1}`;
      const timeslots = [];
      if (!def.archived) {
        for (let dayBack = 13; dayBack >= 0; dayBack--) {
          const day = new Date(now);
          day.setDate(day.getDate() - dayBack);
          const dow = day.getDay();
          if (dayBack !== 0 && (dow === 0 || dow === 6)) continue;
          if ((dayBack + i) % 2 === 0 && dayBack !== 0) continue;
          const sessions = 1 + (i + dayBack) % 2;
          for (let s = 0; s < sessions; s++) {
            const startHour = 9 + s * 3 + i % 2;
            const start = new Date(day);
            start.setHours(startHour, i * 7 % 60, 0, 0);
            const durationMin = 45 + (i + s + dayBack) % 4 * 25;
            const end = new Date(start.getTime() + durationMin * 6e4);
            const isToday = dayBack === 0;
            const leaveRunning = isToday && i === 0 && s === sessions - 1;
            timeslots.push({
              id: `ts-${SLOT_SEQ++}`,
              timerId: id,
              start: iso(start),
              end: leaveRunning ? null : iso(end),
              comment: COMMENTS[(SLOT_SEQ + i) % COMMENTS.length],
              providerId: null,
              providerUserId: null,
              providerEntityId: null
            });
          }
        }
      }
      return {
        id,
        auth0UserId: USER_ID,
        parentTimerId: null,
        name: def.name,
        isVisibleInHud: def.visible !== false,
        isArchived: !!def.archived,
        isBillable: !!def.billable,
        isTrackable: true,
        timeBudgetTotal: def.budget || 0,
        sortIndex: i,
        colour: def.colour,
        providerId: null,
        providerUserId: null,
        providerEntityId: null,
        providerEntityType: null,
        providerLogoUrl: null,
        timeslots
      };
    });
    return { timers };
  }
  var store = buildStore();
  function inRange(slot, start, end) {
    if (!start && !end) return true;
    const s = new Date(slot.start).getTime();
    const e = slot.end ? new Date(slot.end).getTime() : Date.now();
    const lo = start ? new Date(start).getTime() : -Infinity;
    const hi = end ? new Date(end).getTime() : Infinity;
    return s <= hi && e >= lo;
  }
  function timerView(timer, start, end) {
    return Object.assign({}, timer, {
      timeslots: timer.timeslots.filter((sl) => inRange(sl, start, end))
    });
  }
  function findTimer(id) {
    return store.timers.find((t) => t.id === id);
  }
  function nextId(prefix) {
    return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
  }
  var MUTABLE_TIMER_FIELDS = [
    "parentTimerId",
    "name",
    "isVisibleInHud",
    "isArchived",
    "isBillable",
    "timeBudgetTotal",
    "sortIndex",
    "colour"
  ];
  var root = {
    viewer: () => ({
      id: USER_ID,
      timers: (args) => store.timers.filter((t) => typeof args.isArchived === "boolean" ? t.isArchived === args.isArchived : true).map((t) => timerView(t, args.start, args.end)),
      integryUser: {
        id: "integry-1",
        appSdkUrl: null,
        appKey: null,
        userId: USER_ID,
        hash: null,
        bundleId: null,
        bundleInstanceId: null
      }
    }),
    createTimer: ({ input }) => {
      const timer = {
        id: nextId("timer"),
        auth0UserId: USER_ID,
        parentTimerId: input.parentTimerId || null,
        name: input.name || "New timer",
        isVisibleInHud: input.isVisibleInHud !== false,
        isArchived: !!input.isArchived,
        isBillable: !!input.isBillable,
        isTrackable: true,
        timeBudgetTotal: input.timeBudgetTotal || 0,
        sortIndex: input.sortIndex != null ? input.sortIndex : store.timers.length,
        colour: input.colour || PALETTE.blue,
        providerId: null,
        providerUserId: null,
        providerEntityId: null,
        providerEntityType: null,
        providerLogoUrl: null,
        timeslots: []
      };
      store.timers.push(timer);
      return { createdTimer: timer, clientMutationId: input.clientMutationId };
    },
    updateTimer: ({ input }) => {
      const timer = findTimer(input.id);
      if (timer) {
        MUTABLE_TIMER_FIELDS.forEach((k) => {
          if (input[k] !== void 0 && input[k] !== null) timer[k] = input[k];
        });
      }
      return { updatedTimer: timer, clientMutationId: input.clientMutationId };
    },
    bulkUpdateTimers: ({ input }) => {
      const updated = (input.timersToUpdate || []).map((u) => {
        const timer = findTimer(u.id);
        if (timer) {
          MUTABLE_TIMER_FIELDS.forEach((k) => {
            if (u[k] !== void 0 && u[k] !== null) timer[k] = u[k];
          });
        }
        return timer;
      }).filter(Boolean);
      return { updatedTimers: updated, clientMutationId: input.clientMutationId };
    },
    createTimeslot: ({ input }) => {
      const slot = {
        id: nextId("ts"),
        timerId: input.timerId,
        start: input.start,
        end: input.end || null,
        comment: input.comment || null,
        providerId: null,
        providerUserId: null,
        providerEntityId: null
      };
      const timer = findTimer(input.timerId);
      if (timer) timer.timeslots.push(slot);
      return { createdTimeslot: slot, clientMutationId: input.clientMutationId };
    },
    updateTimeslot: ({ input }) => {
      const timer = findTimer(input.timerId);
      let slot = null;
      if (timer) {
        slot = timer.timeslots.find((s) => s.id === input.id);
        if (slot) {
          if (input.start !== void 0) slot.start = input.start;
          if (input.end !== void 0) slot.end = input.end;
          if (input.comment !== void 0) slot.comment = input.comment;
        }
      }
      return { updatedTimeslot: slot, clientMutationId: input.clientMutationId };
    },
    deleteTimeslot: ({ input }) => {
      let removed = 0;
      store.timers.forEach((t) => {
        const before = t.timeslots.length;
        t.timeslots = t.timeslots.filter((s) => s.id !== input.id);
        removed += before - t.timeslots.length;
      });
      return {
        deletedTimeslot: { id: input.id, numDeletedTimeslots: removed },
        clientMutationId: input.clientMutationId
      };
    },
    upsertIntegryBundle: ({ input }) => ({
      upserted: {
        id: input.integryBundle && input.integryBundle.id || "integry-bundle-1",
        bundleInstanceId: input.integryBundle && input.integryBundle.bundleInstanceId || null
      },
      clientMutationId: input.clientMutationId
    }),
    unsyncIntegration: ({ input }) => ({
      clientMutationId: input.clientMutationId,
      unsyncedIntegration: {
        providerId: input.providerId || null,
        numUnsyncedTimers: 0,
        numUnsyncedTimeslots: 0
      }
    })
  };
  var MOCK_ORIGIN = "http://localhost:8080";
  var realFetch = window.fetch.bind(window);
  window.fetch = function(input, opts) {
    const url = String(input && input.url ? input.url : input);
    if (!url.startsWith(MOCK_ORIGIN)) return realFetch(input, opts);
    const method = (opts && opts.method || input && input.method || "GET").toUpperCase();
    if (method !== "POST" || !url.includes("/graphql")) {
      return Promise.resolve(
        new Response(JSON.stringify({ status: "ok", mock: true }), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        })
      );
    }
    let body = {};
    try {
      body = JSON.parse(opts && opts.body || "{}");
    } catch (e) {
    }
    return graphql(schema, body.query, root, null, body.variables || {}).then(
      (result) => new Response(JSON.stringify(result), {
        status: 200,
        headers: { "Content-Type": "application/json" }
      })
    );
  };
  console.log("[mock] in-page GraphQL backend installed for " + MOCK_ORIGIN);
})();
